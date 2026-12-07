import { GoogleGenAI } from "@google/genai";

/**
 * Provedor de IA da AlegrIA, escolhido por variável de ambiente.
 *
 * POR QUE
 * Nesta fase o instituto usa a camada GRATUITA da Gemini API. Ela tem regras
 * que mudam o que podemos enviar (o Google usa o conteúdo para treinar modelos
 * e pessoas podem ler as conversas). Quando o instituto migrar para o Vertex AI
 * (pago, sem uso dos dados para treino), basta trocar as variáveis no Cloud Run.
 *
 * VARIÁVEIS
 * - ALEGRIA_AI_PROVIDER: "gemini-api" (padrão), "vertex" ou "off".
 * - ALEGRIA_AI_TIER: "free" (padrão) ou "paid". Só vale para "gemini-api";
 *   o Vertex é sempre pago. Na dúvida fica "free", que liga todas as travas.
 * - ALEGRIA_AI_MODEL / ALEGRIA_AI_FALLBACK_MODEL: modelos primário e reserva.
 * - GEMINI_API_KEY: chave da Gemini API (provedor "gemini-api").
 * - GOOGLE_CLOUD_PROJECT / GOOGLE_CLOUD_LOCATION: projeto e região do Vertex.
 *   No Cloud Run a autenticação vem da conta de serviço (sem chave no código).
 */

export type AlegriaAiProvider = "gemini-api" | "vertex" | "off";
export type AlegriaAiTier = "free" | "paid";

export interface AlegriaAiConfig {
  provider: AlegriaAiProvider;
  tier: AlegriaAiTier;
  model: string;
  fallbackModel: string;
  apiKey?: string;
  project?: string;
  location?: string;
}

type Env = Record<string, string | undefined>;

export const DEFAULT_ALEGRIA_MODEL = "gemini-4-hydrogen";
export const DEFAULT_ALEGRIA_FALLBACK_MODEL = "gemini-3.1-flash-lite";

function clean(value: string | undefined): string {
  return (value ?? "").trim().replace(/^["']|["']$/g, "").trim();
}

export function resolveAlegriaAiConfig(env: Env = process.env): AlegriaAiConfig {
  const rawProvider = clean(env.ALEGRIA_AI_PROVIDER).toLowerCase();
  const provider: AlegriaAiProvider =
    rawProvider === "vertex" ? "vertex" : rawProvider === "off" ? "off" : "gemini-api";

  // Vertex é sempre pago. Na Gemini API, só "paid" explícito desliga as travas.
  const tier: AlegriaAiTier =
    provider === "vertex" ? "paid" : clean(env.ALEGRIA_AI_TIER).toLowerCase() === "paid" ? "paid" : "free";

  const config: AlegriaAiConfig = {
    provider,
    tier,
    model: clean(env.ALEGRIA_AI_MODEL) || DEFAULT_ALEGRIA_MODEL,
    fallbackModel: clean(env.ALEGRIA_AI_FALLBACK_MODEL) || DEFAULT_ALEGRIA_FALLBACK_MODEL,
  };

  if (provider === "gemini-api") {
    const apiKey = clean(env.GEMINI_API_KEY);
    if (apiKey) config.apiKey = apiKey;
  } else if (provider === "vertex") {
    const project = clean(env.GOOGLE_CLOUD_PROJECT);
    if (project) config.project = project;
    config.location = clean(env.GOOGLE_CLOUD_LOCATION) || "global";
  }
  return config;
}

/** true quando há credenciais suficientes para chamar o modelo. */
export function isAlegriaAiConfigured(config: AlegriaAiConfig): boolean {
  if (config.provider === "gemini-api") return Boolean(config.apiKey);
  if (config.provider === "vertex") return Boolean(config.project);
  return false;
}

export function createAlegriaAiClient(config: AlegriaAiConfig): GoogleGenAI | null {
  if (!isAlegriaAiConfigured(config)) return null;
  if (config.provider === "vertex") {
    return new GoogleGenAI({ vertexai: true, project: config.project, location: config.location });
  }
  return new GoogleGenAI({
    apiKey: config.apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

export function describeMissingAiConfig(config: AlegriaAiConfig): string {
  if (config.provider === "off") return "A AlegrIA ao vivo está desligada neste ambiente.";
  if (config.provider === "vertex") {
    return "A integração com o Vertex AI ainda não está configurada (GOOGLE_CLOUD_PROJECT ausente).";
  }
  return "A integração com a IA Gemini ainda não está configurada (GEMINI_API_KEY ausente em Settings > Secrets).";
}
