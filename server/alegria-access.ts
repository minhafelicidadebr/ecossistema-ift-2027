import type express from "express";

/**
 * Guarda das rotas de IA da AlegrIA no servidor Express (/api/alegria/*).
 *
 * POR QUE
 * As rotas chamavam o Gemini sem login nem limite: qualquer visitante (ou robô)
 * gerava custo sem teto. Agora cada chamada precisa de uma sessão Supabase
 * válida e consome a cota diária do plano do usuário.
 *
 * COMO (sem service role)
 * O servidor repassa o JWT do próprio usuário para a RPC
 * `enforce_ai_usage_limit('aledria-chat')`, a mesma usada pelas Edge Functions.
 * A RPC valida o JWT (auth.uid()), exige consentimento do responsável para
 * menores e conta o uso pelo plano. Se o Supabase não responde, a rota falha
 * fechada (503) em vez de liberar a IA.
 *
 * Visitantes sem login não chegam aqui: o front mostra a prévia local com o
 * acervo verificado (HeroAlegriaLive, dock e chat do curso).
 */

export const ALEGRIA_USAGE_FUNCTION = "aledria-chat";

export interface AlegriaUsage {
  allowed: boolean;
  limit?: number;
  used?: number;
  remaining?: number;
  reset_at?: string;
  reason?: string;
}

export type AlegriaAccessResult =
  | { ok: true; usage: AlegriaUsage }
  | { ok: false; status: 401 | 403 | 429 | 503; code: string; error: string; resetAt?: string };

type Env = Record<string, string | undefined>;

export interface AlegriaAccessConfig {
  supabaseUrl: string;
  anonKey: string;
  fetchImpl?: typeof fetch;
}

export function resolveAlegriaAccessConfig(env: Env = process.env): AlegriaAccessConfig | null {
  const supabaseUrl = (env.SUPABASE_URL || env.VITE_SUPABASE_URL || "").trim();
  const anonKey = (
    env.SUPABASE_ANON_KEY ||
    env.SUPABASE_PUBLISHABLE_KEY ||
    env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    ""
  ).trim();
  if (!supabaseUrl || !anonKey) return null;
  return { supabaseUrl, anonKey };
}

export function extractBearerToken(header: string | undefined): string | null {
  if (!header || !header.startsWith("Bearer ")) return null;
  const token = header.slice(7).trim();
  // JWT: três partes base64url. Rejeita lixo antes de ir à rede.
  if (!/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token) || token.length > 4096) {
    return null;
  }
  return token;
}

export async function checkAlegriaAccess(
  authorizationHeader: string | undefined,
  config: AlegriaAccessConfig | null,
): Promise<AlegriaAccessResult> {
  const token = extractBearerToken(authorizationHeader);
  if (!token) {
    return {
      ok: false,
      status: 401,
      code: "auth_required",
      error: "Entre na sua conta para conversar com a AlegrIA ao vivo.",
    };
  }
  if (!config) {
    return {
      ok: false,
      status: 503,
      code: "auth_unavailable",
      error: "A AlegrIA ao vivo está indisponível no momento.",
    };
  }

  const fetchImpl = config.fetchImpl ?? fetch;
  let response: Response;
  try {
    response = await fetchImpl(
      `${config.supabaseUrl.replace(/\/+$/, "")}/rest/v1/rpc/enforce_ai_usage_limit`,
      {
        method: "POST",
        headers: {
          apikey: config.anonKey,
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ _function_name: ALEGRIA_USAGE_FUNCTION }),
      },
    );
  } catch {
    return {
      ok: false,
      status: 503,
      code: "auth_unavailable",
      error: "A AlegrIA ao vivo está indisponível no momento.",
    };
  }

  if (response.status === 401 || response.status === 403 || response.status === 400) {
    // JWT inválido/expirado, ou "Authentication required" vindo da RPC.
    return {
      ok: false,
      status: 401,
      code: "auth_required",
      error: "Sua sessão expirou. Entre novamente para conversar com a AlegrIA.",
    };
  }
  if (!response.ok) {
    return {
      ok: false,
      status: 503,
      code: "auth_unavailable",
      error: "A AlegrIA ao vivo está indisponível no momento.",
    };
  }

  let usage: AlegriaUsage;
  try {
    usage = (await response.json()) as AlegriaUsage;
  } catch {
    return {
      ok: false,
      status: 503,
      code: "auth_unavailable",
      error: "A AlegrIA ao vivo está indisponível no momento.",
    };
  }

  if (!usage || usage.allowed !== true) {
    if (usage?.reason === "guardian_consent_required") {
      return {
        ok: false,
        status: 403,
        code: "guardian_consent_required",
        error: "Para usar a AlegrIA, falta a autorização do seu responsável.",
      };
    }
    return {
      ok: false,
      status: 429,
      code: "quota_exceeded",
      error: "Você usou todas as conversas de hoje com a AlegrIA. Elas renovam amanhã.",
      resetAt: usage?.reset_at,
    };
  }

  return { ok: true, usage };
}

/** Middleware Express: só segue para o handler da IA se o acesso foi liberado. */
export function requireAlegriaAccess(
  config: AlegriaAccessConfig | null = resolveAlegriaAccessConfig(),
): express.RequestHandler {
  return async (req, res, next) => {
    const result = await checkAlegriaAccess(req.headers.authorization, config);
    if (!result.ok) {
      res.setHeader("Cache-Control", "no-store");
      res.status(result.status).json({ error: result.error, code: result.code, resetAt: result.resetAt });
      return;
    }
    res.locals.alegriaUsage = result.usage;
    next();
  };
}
