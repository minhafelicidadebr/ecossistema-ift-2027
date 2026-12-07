import { extractBearerToken, type AlegriaAccessConfig } from "./alegria-access.ts";
import type { AlegriaAiProvider, AlegriaAiTier } from "./alegria-provider.ts";

/**
 * Travas da camada GRATUITA da Gemini API para a AlegrIA.
 *
 * Na camada gratuita o Google usa o que enviamos para melhorar os modelos,
 * pessoas podem ler as conversas e os termos pedem que não se envie dado
 * pessoal. Os termos da Gemini API (gratuita OU paga) também não permitem o
 * uso por menores de 18. Por isso:
 *
 * 1. Na Gemini API (qualquer camada), só contas ADULTAS (idade confirmada no servidor pela RPC
 *    get_my_guardian_consent_status, com o JWT do próprio usuário) chegam ao
 *    modelo. Menores, contas sem data de nascimento ou falha na checagem
 *    recebem a resposta do acervo verificado. Falha fechada.
 * 2. Na camada gratuita, mensagens com conteúdo emocional pessoal ou tema sensível (violência,
 *    abuso, saúde, drogas etc.) também ficam no acervo verificado.
 * 3. Na camada gratuita, dados pessoais óbvios (e-mail, CPF, CNPJ, telefone, CEP, nome declarado)
 *    são removidos antes de qualquer envio.
 *
 * O protocolo de crise (isCrisisMessage) roda ANTES desta trava, e a cota do
 * plano (requireAlegriaAccess) roda antes de tudo.
 */

export type AlegriaAiRoute =
  | { mode: "live"; prepare: (text: string) => string }
  | { mode: "verified"; reason: "minor_or_unknown_age" | "age_check_unavailable" | "sensitive_content" };

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

const PERSONAL_EMOTION_PATTERNS: RegExp[] = [
  /\b(me sinto|me sentindo|sinto|estou|estava|to|ando|fiquei|vivo)\s+(muito\s+|tao\s+|meio\s+|bem\s+|super\s+|sempre\s+)?(triste|ansios\w*|deprimid\w*|sozinh\w*|mal\b|pessim\w*|angustiad\w*|desesperad\w*|com medo|com raiva|exaust\w*|esgotad\w*|sobrecarregad\w*|vazi\w*|perdid\w*|inutil|culpad\w*|humilhad\w*|rejeitad\w*)/,
  /\b(minha|meu)\s+(ansiedade|depressao|crise|terapia|terapeuta|psicolog\w*|psiquiatr\w*|diagnostico|remedio|medicacao|trauma|tristeza)/,
  /\b(tenho|sofro de|sofro com|fui diagnosticad\w*( com)?|tomo|faco tratamento( para| de)?)\s+(ansiedade|depressao|panico|tdah|autismo|bipolar\w*|burnout|remedio|antidepressiv\w*|ansiolitic\w*|toc\b)/,
  /\b(eu|me)\s+(odeio|machuco|corto)\b/,
  /\bninguem (gosta de mim|me entende|liga pra mim)/,
];

const SENSITIVE_TOPIC_PATTERNS: RegExp[] = [
  /\babus(o|ad\w*|ou)\b/,
  /\bassedi\w*/,
  /\bviolencia\b/,
  /\bagress(ao|or|iva|ivo|ividade)\b/,
  /\bestupr\w*/,
  /\bbullying\b/,
  /\b(apanho|apanhei|me bate|me bateu)\b/,
  /\b(drogas?|maconha|cocaina|alcool|bebi demais)\b/,
  /\b(gravidez|gravida|aborto)\b/,
  /\bsexua(l|is)\b/,
  /\bautomutila\w*/,
  /\b(luto|morreu|faleceu)\b/,
];

/** Conteúdo emocional pessoal ou tema sensível: não vai para a camada gratuita. */
export function isSensitiveForFreeTier(text: string): boolean {
  const norm = normalize(text);
  return (
    PERSONAL_EMOTION_PATTERNS.some((re) => re.test(norm)) ||
    SENSITIVE_TOPIC_PATTERNS.some((re) => re.test(norm))
  );
}

const REDACTED = "[dado removido]";

/** Remove dados pessoais óbvios antes de enviar texto à camada gratuita. */
export function redactPersonalData(text: string): string {
  return text
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, REDACTED)
    .replace(/\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/g, REDACTED) // CNPJ
    .replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, REDACTED) // CPF
    .replace(/\b\d{5}-\d{3}\b/g, REDACTED) // CEP
    .replace(/(\+?55\s?)?\(?\b\d{2}\)?\s?9?\d{4}[-\s]?\d{4}\b/g, REDACTED) // telefone
    .replace(/\b\d{8,}\b/g, REDACTED)
    .replace(
      /\b([Mm]eu nome (e|é)|[Mm]e chamo|[Ee]u sou (o|a))\s+[A-ZÀ-Ý][\p{L}'-]+(\s+[A-ZÀ-Ý][\p{L}'-]+){0,3}/gu,
      `$1 ${REDACTED}`,
    );
}

/** Idade confirmada no servidor: só `reason: "adult"` libera. Tudo o mais fecha. */
export async function isConfirmedAdult(
  authorizationHeader: string | undefined,
  config: AlegriaAccessConfig | null,
): Promise<"adult" | "not_adult" | "unavailable"> {
  const token = extractBearerToken(authorizationHeader);
  if (!token || !config) return "unavailable";
  const fetchImpl = config.fetchImpl ?? fetch;
  try {
    const response = await fetchImpl(
      `${config.supabaseUrl.replace(/\/+$/, "")}/rest/v1/rpc/get_my_guardian_consent_status`,
      {
        method: "POST",
        headers: {
          apikey: config.anonKey,
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: "{}",
      },
    );
    if (!response.ok) return "unavailable";
    const status = (await response.json()) as { reason?: unknown } | null;
    return status?.reason === "adult" ? "adult" : "not_adult";
  } catch {
    return "unavailable";
  }
}

const identity = (text: string) => text;

export async function decideAlegriaAiRoute(params: {
  provider: AlegriaAiProvider;
  tier: AlegriaAiTier;
  authorizationHeader: string | undefined;
  accessConfig: AlegriaAccessConfig | null;
  userTexts: string[];
}): Promise<AlegriaAiRoute> {
  const isFree = params.tier === "free";

  // Camada gratuita: conteúdo sensível nunca sai do servidor.
  if (isFree && params.userTexts.some((text) => isSensitiveForFreeTier(text))) {
    return { mode: "verified", reason: "sensitive_content" };
  }

  // Termos da Gemini API (pagos ou não): nada de menores de 18.
  if (params.provider === "gemini-api") {
    const age = await isConfirmedAdult(params.authorizationHeader, params.accessConfig);
    if (age === "unavailable") return { mode: "verified", reason: "age_check_unavailable" };
    if (age === "not_adult") return { mode: "verified", reason: "minor_or_unknown_age" };
  }

  return { mode: "live", prepare: isFree ? redactPersonalData : identity };
}
