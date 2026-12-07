import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "@/firebase";
import {
  validateBrasiliaLeadInput,
  type BrasiliaLeadInput,
} from "./brasiliaData";

export interface BrasiliaLeadSubmitResult {
  ok: boolean;
  leadId?: string;
  persistedInCloud?: boolean;
  error?: string;
}

/**
 * Persiste o registro de triagem ou adesão de parceiro de Brasília-DF:
 * 1) Sempre valida e envia para POST /api/brasilia/leads (funciona para visitantes públicos)
 * 2) Quando o usuário está autenticado e verificado no Firebase Auth, sincroniza também
 *    em /brasiliaTriageLeads/{leadId} obedecendo estritamente o blueprint e as regras Firestore.
 */
export async function submitBrasiliaLead(
  input: BrasiliaLeadInput,
): Promise<BrasiliaLeadSubmitResult> {
  const check = validateBrasiliaLeadInput(input);
  if (!check.valid) {
    return { ok: false, error: check.error };
  }

  const sanitized: BrasiliaLeadInput = {
    name: input.name.trim().slice(0, 120),
    email: input.email.trim().slice(0, 180),
    whatsapp: (input.whatsapp ?? "").trim().slice(0, 32),
    organization: (input.organization ?? "").trim().slice(0, 140),
    sectorId: input.sectorId,
    raId: input.raId,
    interestType: input.interestType,
  };

  let leadId = `bsb_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

  try {
    const response = await fetch("/api/brasilia/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sanitized),
    });
    const payload = (await response.json()) as {
      ok?: boolean;
      leadId?: string;
      error?: string;
    };
    if (!response.ok || !payload.ok) {
      return {
        ok: false,
        error: payload.error || "Não foi possível registrar seus dados agora.",
      };
    }
    if (payload.leadId && /^[a-zA-Z0-9_-]{4,80}$/.test(payload.leadId)) {
      leadId = payload.leadId;
    }
  } catch {
    return {
      ok: false,
      error: "Erro de conexão ao registrar seu contato. Tente novamente em instantes.",
    };
  }

  // Sincronização opcional no Firestore para usuários autenticados e verificados
  let persistedInCloud = false;
  const currentUser = auth.currentUser;
  if (currentUser && currentUser.emailVerified) {
    const path = `brasiliaTriageLeads/${leadId}`;
    try {
      await setDoc(doc(db, "brasiliaTriageLeads", leadId), {
        ownerUid: currentUser.uid,
        name: sanitized.name,
        email: sanitized.email,
        whatsapp: sanitized.whatsapp ?? "",
        organization: sanitized.organization ?? "",
        sectorId: sanitized.sectorId,
        raId: sanitized.raId,
        interestType: sanitized.interestType,
        createdAt: serverTimestamp(),
      });
      persistedInCloud = true;
    } catch (err) {
      // Não bloqueia o fluxo do cidadão se o sync secundário falhar, mas reporta erro estruturado
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch {
        // Logged cleanly by handleFirestoreError
      }
    }
  }

  return { ok: true, leadId, persistedInCloud };
}
