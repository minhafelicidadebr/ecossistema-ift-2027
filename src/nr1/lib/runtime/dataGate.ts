// @ts-nocheck -- pre-existing type errors carried over from the original project
import { runtimeDataPolicy, type DataMode } from "@nr1/data/runtimePolicy";
import { handleSyntheticLocalSupabaseFetch } from "@nr1/lib/runtime/syntheticPilotSession";

type RuntimeEnvironment = {
  VITE_NR1_DATA_MODE?: string;
  VITE_NR1_SUPABASE_URL?: string;
};

type DataPolicy = {
  version: string;
  gate: string;
  maximumAllowedDataMode: DataMode;
  realDataApprovalReference: string | null;
  reason: string;
};

export type DataGateStatus = {
  allowed: boolean;
  gate: string;
  policyVersion: string;
  requestedMode: DataMode;
  targetKind: "local" | "remote" | "invalid";
  reason: string;
};

export class DataGateBlockedError extends Error {
  readonly code = "REAL_DATA_GATE_BLOCKED";
  readonly status: DataGateStatus;

  constructor(status: DataGateStatus) {
    super(status.reason);
    this.name = "DataGateBlockedError";
    this.status = status;
  }
}

const DEFAULT_LOCAL_TARGET = "http://127.0.0.1:54321";

const EDGE_FUNCTION_TO_NR1_API: Record<string, string> = {
  "driver-chat": "/api/nr1/ai/driver-chat",
  "driver-dynamic": "/api/nr1/ai/driver-dynamic",
  "strategia-rewrite": "/api/nr1/ai/strategia-rewrite",
  "estrategia-chat": "/api/nr1/ai/estrategia-chat",
  "nexo-driver-recommendations": "/api/nr1/nexo/recommendations",
  "generate-document": "/api/nr1/documents/generate",
  "generate-pdf": "/api/nr1/documents/pdf",
  "mercado-pago-create-subscription": "/api/nr1/billing/subscription",
};

function requestedModeFrom(environment: RuntimeEnvironment): DataMode {
  return environment.VITE_NR1_DATA_MODE === "real" ? "real" : "synthetic";
}

export function classifyDataTarget(target: string): DataGateStatus["targetKind"] {
  if (target.startsWith("/api/nr1/")) {
    return "local";
  }
  try {
    const url = new URL(target);
    const hostname = url.hostname.toLowerCase();
    const localHosts = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

    return localHosts.has(hostname) || hostname.endsWith(".localhost") ? "local" : "remote";
  } catch {
    return "invalid";
  }
}

export function evaluateDataGate(
  target: string,
  environment: RuntimeEnvironment,
  policy: DataPolicy = runtimeDataPolicy,
): DataGateStatus {
  const requestedMode = requestedModeFrom(environment);
  // Alvo vazio é configuração ausente: falha fechada (o padrão local só entra
  // quando a variável nem existe, em runtimeDataGateStatus abaixo).
  const targetKind = classifyDataTarget(target);

  if (targetKind === "invalid") {
    return {
      allowed: false,
      gate: policy.gate,
      policyVersion: policy.version,
      requestedMode,
      targetKind,
      reason: "Configuração de serviço ausente ou inválida; acesso a dados bloqueado por segurança.",
    };
  }

  if (targetKind === "local" && requestedMode === "synthetic") {
    return {
      allowed: true,
      gate: policy.gate,
      policyVersion: policy.version,
      requestedMode,
      targetKind,
      reason: "Ambiente local autorizado para dados sintéticos e API isolada NR-1.",
    };
  }

  const realModeApproved =
    requestedMode === "real" &&
    policy.maximumAllowedDataMode === "real" &&
    Boolean(policy.realDataApprovalReference);

  if (targetKind === "remote" && realModeApproved) {
    return {
      allowed: true,
      gate: policy.gate,
      policyVersion: policy.version,
      requestedMode,
      targetKind,
      reason: `Dados reais autorizados por ${policy.realDataApprovalReference}.`,
    };
  }

  return {
    allowed: false,
    gate: policy.gate,
    policyVersion: policy.version,
    requestedMode,
    targetKind,
    reason: policy.reason,
  };
}

function requestUrl(input: RequestInfo | URL): string {
  if (typeof input === "string") return input;
  if (input instanceof URL) return input.toString();
  return input.url;
}

function resolveMappedNr1ApiPath(url: string): string | null {
  if (url.startsWith("/api/nr1/")) return url;
  try {
    const parsed = new URL(url, typeof window !== "undefined" ? window.location.origin : "http://127.0.0.1:3000");
    if (parsed.pathname.startsWith("/api/nr1/")) {
      return `${parsed.pathname}${parsed.search}`;
    }
    const match = parsed.pathname.match(/\/functions\/v1\/([a-z0-9-]+)$/i);
    if (match && EDGE_FUNCTION_TO_NR1_API[match[1]]) {
      return EDGE_FUNCTION_TO_NR1_API[match[1]];
    }
  } catch {
    return null;
  }
  return null;
}

export function createDataFetch(
  fetchImplementation: typeof fetch,
  environment: RuntimeEnvironment,
  policy: DataPolicy = runtimeDataPolicy,
): typeof fetch {
  const isBrowserDefaultFetch =
    typeof globalThis.fetch === "function" &&
    fetchImplementation === globalThis.fetch;

  return async (input, init) => {
    const url = requestUrl(input);

    // 1. Direct & Edge-Function-mapped requests always route to our isolated /api/nr1/* Express backend
    const mappedNr1Path = resolveMappedNr1ApiPath(url);
    if (mappedNr1Path) {
      try {
        const headers = new Headers(init?.headers);
        if (!headers.has("Content-Type") && init?.body) {
          headers.set("Content-Type", "application/json");
        }
        headers.delete("apikey");
        return await fetchImplementation(mappedNr1Path, {
          ...init,
          headers,
        });
      } catch (backendErr) {
        if (requestedModeFrom(environment) === "synthetic") {
          return handleSyntheticLocalSupabaseFetch(url, init);
        }
        throw backendErr;
      }
    }

    const status = evaluateDataGate(url, environment, policy);
    if (!status.allowed) throw new DataGateBlockedError(status);

    // 2. Em modo sintético local no navegador, roteamos consultas REST/DB diretamente para
    // o motor determinístico sintético, evitando ERR_CONNECTION_REFUSED em 127.0.0.1:54321.
    if (
      isBrowserDefaultFetch &&
      status.targetKind === "local" &&
      status.requestedMode === "synthetic"
    ) {
      return handleSyntheticLocalSupabaseFetch(url, init);
    }

    try {
      return await fetchImplementation(input, init);
    } catch (error) {
      if (status.targetKind === "local" && status.requestedMode === "synthetic") {
        return handleSyntheticLocalSupabaseFetch(url, init);
      }
      throw error;
    }
  };
}

export const dataFetch = createDataFetch(globalThis.fetch, import.meta.env);

export const currentDataGateStatus = evaluateDataGate(
  import.meta.env.VITE_NR1_SUPABASE_URL ?? DEFAULT_LOCAL_TARGET,
  import.meta.env,
);
