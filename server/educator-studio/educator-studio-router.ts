import crypto from "node:crypto";
import express from "express";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import { z } from "zod";
import {
  AUDIENCE_META,
  getAllEducatorModules,
  type EducatorAudience,
  type EducatorModuleCatalogItem,
} from "../../src/lib/estudio-educador/educatorPromptEngine.ts";
import { buildSevenLayerChampionEnvelope } from "../../src/lib/estudio-educador/studioPromptRepertoire30.ts";
import { INFOGRAPHIC_STYLES } from "../../src/lib/estudio-educador/infographicStylePresets.ts";

const TEXT_MODEL = "gemini-4-hydrogen";
const TEXT_FALLBACK_MODEL = "gemini-3.1-flash-lite";
const TTS_PODCAST_MODEL = "gemini-3.8-flash-tts";
const TTS_FALLBACK_MODEL = "gemini-3.8-flash-lite-tts";

const STYLE_LABEL_BY_ID = new Map(INFOGRAPHIC_STYLES.map((s) => [s.id, s.label]));

const VALID_INFOGRAPHIC_TYPES = new Set([
  "stat_highlight",
  "comparison",
  "steps_3",
  "pillars",
  "quote_evidence",
]);

const VALID_VISUAL_THEMES = new Set([
  "studio",
  "classroom",
  "campaign",
  "nature",
  "science",
  "flow",
  "relations",
  "leadership",
  "vitality",
]);

function normalizeTextForTts(rawText: string): string {
  return rawText
    .replace(/[*_`#[\]()]/g, "")
    .replace(/\.{3,}/g, ", ")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

const SIGNING_SECRET =
  process.env.EDUCATOR_STUDIO_TOKEN_SECRET?.trim() ||
  crypto
    .createHash("sha256")
    .update(
      `${process.env.EDUCATOR_STUDIO_PASSPHRASE?.trim() || "luzpazeamor"}|${
        process.env.GEMINI_API_KEY?.trim().slice(0, 12) || "ift-local"
      }|ift-educator-studio-v5`,
      "utf8",
    )
    .digest("hex");
const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

// Simple per-IP in-memory rate limit to protect Gemini quota
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 35;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function getExpectedPassphrase(): string {
  const envPass = process.env.EDUCATOR_STUDIO_PASSPHRASE?.trim();
  return (envPass && envPass.length > 0 ? envPass : "luzpazeamor").toLowerCase();
}

function verifyPassphraseConstantTime(candidate: string): boolean {
  const normalized = candidate.trim().toLowerCase();
  const expected = getExpectedPassphrase();
  const hashA = crypto.createHash("sha256").update(normalized, "utf8").digest();
  const hashB = crypto.createHash("sha256").update(expected, "utf8").digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function issueStudioBearerToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      scope: "educator-studio",
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto.randomBytes(8).toString("hex"),
    }),
    "utf8",
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", SIGNING_SECRET)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function verifyStudioBearerToken(authHeader: string | undefined): boolean {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false;
  const token = authHeader.slice("Bearer ".length).trim();
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payloadB64, providedSig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", SIGNING_SECRET)
    .update(payloadB64)
    .digest("base64url");

  const sigA = Buffer.from(providedSig, "utf8");
  const sigB = Buffer.from(expectedSig, "utf8");
  if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
    return false;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8"),
    ) as { scope?: string; exp?: number };
    return (
      decoded.scope === "educator-studio" &&
      typeof decoded.exp === "number" &&
      decoded.exp > Date.now()
    );
  } catch {
    return false;
  }
}

let cachedAiClient: GoogleGenAI | null | undefined;
let cachedTtsClient: GoogleGenAI | null | undefined;

function readGeminiApiKey(): string {
  const rawKey = process.env.GEMINI_API_KEY?.trim();
  return rawKey ? rawKey.replace(/^["']|["']$/g, "").trim() : "";
}

function createGeminiClient(apiVersion?: "v1beta"): GoogleGenAI | null {
  const apiKey = readGeminiApiKey();
  if (!apiKey) return null;

  if (apiVersion === "v1beta") {
    if (cachedTtsClient === undefined) {
      cachedTtsClient = new GoogleGenAI({
        apiKey,
        apiVersion: "v1beta",
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return cachedTtsClient;
  }

  if (cachedAiClient === undefined) {
    cachedAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return cachedAiClient;
}

function classifyError(err: unknown): { status: number; error: string; reason: string } {
  const errObj = err as { status?: number; name?: string; message?: string } | null;
  const status = typeof errObj?.status === "number" ? errObj.status : 502;
  const msg = typeof errObj?.message === "string" ? errObj.message : String(err);
  const name = typeof errObj?.name === "string" ? errObj.name : "";
  const reason = msg.replace(/AIza[0-9A-Za-z_-]{10,}/g, "[REDACTED]").slice(0, 260);

  if (status === 429 || msg.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      error:
        "Limite temporário de requisições da IA Gemini atingido. Aguarde alguns segundos e tente novamente.",
      reason,
    };
  }
  if (
    status === 401 ||
    status === 403 ||
    msg.includes("API_KEY_INVALID") ||
    msg.includes("PERMISSION_DENIED")
  ) {
    return {
      status: 403,
      error:
        "Não foi possível autenticar na API Gemini. Verifique a chave GEMINI_API_KEY em Settings > Secrets.",
      reason,
    };
  }
  if (status === 503 || msg.includes("UNAVAILABLE") || msg.includes("high demand")) {
    return {
      status: 503,
      error:
        "O motor Gemini está com pico momentâneo de demanda. Aguarde alguns segundos e clique novamente.",
      reason,
    };
  }
  if (
    name === "TimeoutError" ||
    name === "AbortError" ||
    msg.includes("AbortError") ||
    msg.includes("timeout") ||
    msg.includes("was aborted")
  ) {
    return {
      status: 504,
      error: "A geração excedeu o tempo limite. Tente novamente em instantes.",
      reason,
    };
  }
  return {
    status: 502,
    error: "Não foi possível concluir a geração no motor Gemini agora. Tente novamente em instantes.",
    reason,
  };
}

const customSourceSchema = z.object({
  title: z.string().trim().min(1).max(120),
  content: z.string().trim().min(1).max(8000),
});

const baseNotebookRequestSchema = z.object({
  moduleKeys: z.array(z.string().trim().min(1).max(80)).min(1).max(3),
  audience: z
    .enum(["adolescentes", "professores", "familias", "campanha_escola"])
    .default("adolescentes"),
  schoolName: z.string().trim().max(120).optional().default(""),
  customGoal: z.string().trim().max(320).optional().default(""),
  lessonFocus: z.string().trim().max(220).optional().default(""),
  freePrompt: z.string().trim().max(1200).optional().default(""),
  superPromptId: z.string().trim().max(80).optional().default(""),
  customSources: z.array(customSourceSchema).max(3).optional().default([]),
});

function resolveSelectedModules(keys: readonly string[]): EducatorModuleCatalogItem[] {
  const catalog = getAllEducatorModules();
  const byKey = new Map(catalog.map((m) => [m.key, m]));
  return keys
    .map((k) => byKey.get(k))
    .filter((m): m is EducatorModuleCatalogItem => Boolean(m));
}

function buildGroundedRagPacket(
  modules: readonly EducatorModuleCatalogItem[],
  audience: EducatorAudience,
  schoolName: string,
  customGoal: string,
  customSources: readonly { title: string; content: string }[],
  lessonFocus = "",
): string {
  const audienceMeta = AUDIENCE_META[audience];

  const moduleBlocks = modules
    .map(
      (m, i) => `### MATERIAL OFICIAL ${i + 1}: ${m.trackLabel} — ${m.numberLabel}: ${m.title}
- Subtítulo: ${m.subtitle}
- Síntese verificada: ${m.summary}
- Conceitos-chave: ${m.keyConcepts.join(" | ")}
- Tópicos/Aulas: ${m.lessonTitles.join(" ; ")}
- Micro-prática recomendada: ${m.classroomPractice}
- Referências auditadas (PAA v4.0): ${m.verifiedSources.join(" ; ")}`,
    )
    .join("\n\n");

  const customBlocks =
    customSources.length > 0
      ? "\n\n### DOCUMENTOS ADICIONAIS ENVIADOS PELO EDUCADOR\n" +
        customSources
          .map(
            (src, i) =>
              `#### Documento Extra ${i + 1}: ${src.title}\n${src.content.slice(0, 6000)}`,
          )
          .join("\n\n")
      : "";

  const lessonLine = lessonFocus.trim()
    ? `\n- Aula / Tópico Prioritário selecionado pelo educador: ${lessonFocus.trim()}`
    : "";

  return `## MATERIAL-BASE CIENTÍFICO VERIFICADO (PAA v4.0 — INSTITUTO FELICIDADE PARA TODOS)
- Público-alvo: ${audienceMeta.label} (${audienceMeta.ageNote})
- Tom pedagógico obrigatório: ${audienceMeta.tone}
- Instituição/Escola: ${schoolName || "Escola Parceira (adaptável)"}
- Objetivo declarado pelo educador: ${customGoal || "Engajar com rigor científico, neuroaprendizagem, baixa carga cognitiva e aplicação prática imediata."}${lessonLine}

${moduleBlocks}${customBlocks}

## REGRAS INVIOLÁVEIS (PROTOCOLO ANTI-ALUCINAÇÃO PAA v4.0)
1. Ancore-se EXCLUSIVAMENTE nos materiais oficiais acima e em consensos científicos citados neles. NUNCA invente percentuais falsos, DOIs ou estudos inexistentes.
2. Escopo 100% educacional e preventivo — nunca diagnóstico clínico ou promessa terapêutica.
3. Preserve a rede de acolhimento humano quando relevante: Orientação Educacional, Família, RAPS/SUS e CVV 188 (24h gratuito).
4. Responda sempre em português do Brasil claro, acolhedor, criativo e livre de jargão técnico desnecessário.`;
}

export function parseJsonSafe<T>(rawText: string): T | null {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1)) as T;
      } catch {
        return null;
      }
    }
    return null;
  }
}

function isAuthError(err: unknown): boolean {
  const errObj = err as { status?: number; message?: string } | null;
  const msg = String(errObj?.message ?? err ?? "");
  return (
    errObj?.status === 401 ||
    errObj?.status === 403 ||
    msg.includes("API_KEY_INVALID") ||
    msg.includes("PERMISSION_DENIED")
  );
}

function isSchemaConstraintError(err: unknown): boolean {
  const errObj = err as { status?: number; message?: string } | null;
  const msg = String(errObj?.message ?? err ?? "");
  return (
    errObj?.status === 400 ||
    msg.includes("INVALID_ARGUMENT") ||
    msg.includes("too many states") ||
    msg.includes("schema")
  );
}

function isTransient503Error(err: unknown): boolean {
  const errObj = err as { status?: number; message?: string } | null;
  const msg = String(errObj?.message ?? err ?? "");
  return (
    errObj?.status === 503 ||
    msg.includes("503") ||
    msg.includes("UNAVAILABLE") ||
    msg.includes("high demand")
  );
}

async function generateStructuredJson(
  ai: GoogleGenAI,
  params: {
    systemInstruction: string;
    prompt: string;
    responseSchema?: Record<string, unknown>;
    timeoutMs?: number;
  },
): Promise<{ text: string; model: string }> {
  const timeout = params.timeoutMs ?? 55000;

  const invokeModel = async (
    model: string,
    includeSchema: boolean,
    includeThinking: boolean,
  ): Promise<string> => {
    let lastErr: unknown;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: params.prompt,
          config: {
            systemInstruction: params.systemInstruction,
            responseMimeType: "application/json",
            ...(includeSchema && params.responseSchema
              ? { responseSchema: params.responseSchema }
              : {}),
            ...(includeThinking
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
            abortSignal: AbortSignal.timeout(timeout),
          },
        });
        if (response.text?.trim()) {
          return response.text;
        }
        throw new Error(`Empty text response from ${model}`);
      } catch (err) {
        lastErr = err;
        if (isAuthError(err)) throw err;
        if (isTransient503Error(err) && attempt < 2) {
          await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
          continue;
        }
        throw err;
      }
    }
    throw lastErr;
  };

  // Tier 1: Primary gemini-4-hydrogen (with optional responseSchema)
  try {
    const text = await invokeModel(TEXT_MODEL, Boolean(params.responseSchema), true);
    return { text, model: TEXT_MODEL };
  } catch (primaryErr) {
    if (isAuthError(primaryErr)) {
      throw primaryErr;
    }
    console.warn(
      `[EducatorStudio] Primary ${TEXT_MODEL} failed:`,
      (primaryErr as { message?: string })?.message?.slice(0, 220) ?? primaryErr,
    );

    // Tier 2: If responseSchema triggered a 400 grammar state-space constraint, retry gemini-4-hydrogen cleanly with JSON MIME type
    if (params.responseSchema && isSchemaConstraintError(primaryErr)) {
      try {
        const text = await invokeModel(TEXT_MODEL, false, true);
        return { text, model: TEXT_MODEL };
      } catch (tier2Err) {
        if (isAuthError(tier2Err)) throw tier2Err;
        console.warn(
          `[EducatorStudio] Tier-2 JSON retry on ${TEXT_MODEL} failed:`,
          (tier2Err as { message?: string })?.message?.slice(0, 220) ?? tier2Err,
        );
      }
    }

    // Tier 3: Failover to gemini-3.1-flash-lite with JSON MIME type (with 503 backoff)
    const text = await invokeModel(TEXT_FALLBACK_MODEL, false, false);
    return { text, model: TEXT_FALLBACK_MODEL };
  }
}

interface NormalizedSlide {
  slideNumber: number;
  block: string;
  headline: string;
  onScreenBullets: string[];
  infographicType: "stat_highlight" | "comparison" | "steps_3" | "pillars" | "quote_evidence";
  infographicTitle: string;
  infographicItems: Array<{ label: string; value: string }>;
  teacherNarrative: string;
  neuroPrinciple: string;
  visualTheme:
    | "studio"
    | "classroom"
    | "campaign"
    | "nature"
    | "science"
    | "flow"
    | "relations"
    | "leadership"
    | "vitality";
  hollywoodImagePrompt: string;
  sourceCitation: string;
}

interface NormalizedSlideDeck {
  deckTitle: string;
  deckSubtitle: string;
  durationLabel: string;
  slides: NormalizedSlide[];
}

export function normalizeGeneratedSlideDeck(
  raw: Record<string, unknown>,
  modules: readonly EducatorModuleCatalogItem[],
): NormalizedSlideDeck | null {
  const rawSlides = Array.isArray(raw.slides) ? raw.slides : [];
  if (rawSlides.length === 0) return null;

  const fallbackCitation =
    modules[0]?.verifiedSources[0] ?? "Instituto Felicidade para Todos (PAA v4.0)";
  const defaultTitle = modules[0]?.title ?? "Ciência da Felicidade e do Bem-Estar";

  const slides: NormalizedSlide[] = rawSlides.slice(0, 15).map((entry, idx) => {
    const item = (entry && typeof entry === "object" ? entry : {}) as Record<string, unknown>;
    const rawBullets = Array.isArray(item.onScreenBullets)
      ? item.onScreenBullets.map((b) => String(b ?? "").trim()).filter(Boolean)
      : [];
    const rawInfoItems = Array.isArray(item.infographicItems)
      ? item.infographicItems
          .map((it) => {
            if (!it || typeof it !== "object") return null;
            const rec = it as Record<string, unknown>;
            const label = String(rec.label ?? "").trim();
            const value = String(rec.value ?? "").trim();
            return label && value ? { label, value } : null;
          })
          .filter((x): x is { label: string; value: string } => Boolean(x))
      : [];

    const rawInfoType = String(item.infographicType ?? "pillars").trim();
    const infographicType = (
      VALID_INFOGRAPHIC_TYPES.has(rawInfoType) ? rawInfoType : "pillars"
    ) as NormalizedSlide["infographicType"];

    const rawTheme = String(item.visualTheme ?? "classroom").trim();
    const visualTheme = (
      VALID_VISUAL_THEMES.has(rawTheme) ? rawTheme : "classroom"
    ) as NormalizedSlide["visualTheme"];

    const defaultBlock =
      idx < 3
        ? "Abertura & Atenção"
        : idx < 7
          ? "Ciência & Quebra de Mito"
          : idx < 11
            ? "Experiência & Aplicação"
            : "Consolidação & Ação";

    return {
      slideNumber: Number.isFinite(Number(item.slideNumber)) ? Number(item.slideNumber) : idx + 1,
      block: String(item.block ?? "").trim() || defaultBlock,
      headline: String(item.headline ?? "").trim() || `Etapa ${idx + 1}: ${defaultTitle}`,
      onScreenBullets:
        rawBullets.length > 0
          ? rawBullets.slice(0, 3)
          : ["Ideia-força ancorada em evidência científica", "Aplicação prática imediata na turma"],
      infographicType,
      infographicTitle: String(item.infographicTitle ?? "").trim() || "Síntese Visual",
      infographicItems:
        rawInfoItems.length > 0
          ? rawInfoItems.slice(0, 3)
          : [
              { label: "Foco", value: "Prática ativa" },
              { label: "Base", value: "Ciência do Bem-Estar" },
            ],
      teacherNarrative:
        String(item.teacherNarrative ?? "").trim() ||
        "Conduza a turma com leveza, conectando a evidência científica à rotina real dos estudantes.",
      neuroPrinciple:
        String(item.neuroPrinciple ?? "").trim() ||
        "Carga Cognitiva (Sweller) + Codificação Dual (Paivio)",
      visualTheme,
      hollywoodImagePrompt:
        String(item.hollywoodImagePrompt ?? "").trim() ||
        "Editorial sunlit Brazilian classroom with diverse smiling students collaborating warmly, shot on ARRI Alexa Mini LF 35mm f/1.8, golden hour rim light, generous negative space for typography, 16:9, zero text, zero logos",
      sourceCitation: String(item.sourceCitation ?? "").trim() || fallbackCitation,
    };
  });

  return {
    deckTitle: String(raw.deckTitle ?? "").trim() || `Aula Interativa: ${defaultTitle}`,
    deckSubtitle:
      String(raw.deckSubtitle ?? "").trim() ||
      "Apresentação neuroeducacional ancorada em evidências (PAA v4.0)",
    durationLabel: String(raw.durationLabel ?? "").trim() || "50 min · 15 slides",
    slides,
  };
}

export function createEducatorStudioRouter(): express.Router {
  const router = express.Router();
  router.use(express.json({ limit: "512kb" }));

  // 0. Passphrase verification & Bearer token issuance
  router.post("/unlock", (req, res) => {
    const schema = z.object({
      passphrase: z.string().min(1).max(128),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success || !verifyPassphraseConstantTime(parsed.data.passphrase)) {
      res.status(401).json({
        ok: false,
        error: "Senha institucional incorreta. Verifique com a coordenação e tente novamente.",
      });
      return;
    }
    const token = issueStudioBearerToken();
    res.json({ ok: true, token, expiresInSeconds: Math.floor(TOKEN_TTL_MS / 1000) });
  });

  // Auth & rate-limit guard for all AI studio generation routes
  const requireStudioAuth: express.RequestHandler = (req, res, next) => {
    if (!verifyStudioBearerToken(req.headers.authorization)) {
      res.status(401).json({
        error: "Sessão do Estúdio expirada ou não autenticada. Digite a senha novamente.",
      });
      return;
    }
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error: "Muitas gerações em sequência. Aguarde alguns minutos antes de gerar novamente.",
      });
      return;
    }
    next();
  };

  // 1. Live 15-Slide Presentation Generator (NotebookLM Native Engine)
  router.post("/generate-slides", requireStudioAuth, async (req, res) => {
    const parsed = baseNotebookRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Parâmetros inválidos para geração dos 15 slides." });
      return;
    }

    const modules = resolveSelectedModules(parsed.data.moduleKeys);
    if (modules.length === 0) {
      res.status(400).json({ error: "Selecione pelo menos um módulo válido do catálogo." });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Motor Gemini não configurado no servidor (GEMINI_API_KEY ausente em Settings > Secrets).",
      });
      return;
    }

    const ragPacket = buildGroundedRagPacket(
      modules,
      parsed.data.audience,
      parsed.data.schoolName,
      parsed.data.customGoal,
      parsed.data.customSources,
      parsed.data.lessonFocus,
    );

    const systemInstruction =
      "Você é o Estúdio Criativo do Educador do Instituto Felicidade para Todos, especialista em Ciência da Aprendizagem, Narrativa Docente, Direção de Fotografia Estilo Hollywood e Rigor Científico (PAA v4.0). Retorne APENAS JSON válido, conciso e de altíssimo impacto didático.";

    const championEnvelope = buildSevenLayerChampionEnvelope({
      mediaFormatLabel: "Apresentação Completa de 15 Slides (PowerPoint e PDF 16:9)",
      visualStyleLabel: "Editorial Luminoso · Cinema Pedagógico 16:9",
      freePrompt: parsed.data.freePrompt,
      superPromptId: parsed.data.superPromptId,
      lessonFocus: parsed.data.lessonFocus,
      audienceLabel: AUDIENCE_META[parsed.data.audience].label,
      moduleTitle: modules[0]?.title ?? "Ciência do Bem-Estar",
    });

    const sharedSlideRules = `REGRAS DE EXCELÊNCIA (NEUROAPRENDIZAGEM + 5 SKILLS):
- headline: magnética, até 10 palavras;
- onScreenBullets: 2 a 3 tópicos ultra-curtos (máximo 35 palavras visíveis na tela — Teoria da Carga Cognitiva de Sweller);
- infographicType: escolha exatamente um entre "stat_highlight", "comparison", "steps_3", "pillars", "quote_evidence";
- infographicTitle: título curto (até 6 palavras);
- infographicItems: exatamente 2 a 3 pares curtos { "label": "...", "value": "..." } (Codificação Dual de Paivio);
- teacherNarrative: fala natural e envolvente para o professor (2 frases curtas, incluindo 1 pergunta socrática ou pausa);
- neuroPrinciple: 1 linha curta com o princípio científico aplicado;
- visualTheme: escolha exatamente um entre "studio", "classroom", "campaign", "nature", "science", "flow", "relations", "leadership", "vitality";
- hollywoodImagePrompt: prompt fotográfico editorial em inglês (1 frase concisa com câmera/lente 35mm, golden hour, elenco brasileiro diverso, negative space, 16:9, zero text, zero logos);
- sourceCitation: cite apenas fontes reais presentes no material-base acima.`;

    const batchAPrompt = `${ragPacket}

${championEnvelope}

Gere a PARTE 1 (EXATAMENTE 8 SLIDES, numerados de 1 a 8) de uma apresentação completa de 15 slides:
- Slides 1 a 3: Bloco "Abertura & Atenção" (Slide 1 Capa cinematográfica, Slide 2 Pergunta disparadora com Efeito Zeigarnik, Slide 3 Mapa da jornada em 3 paradas)
- Slides 4 a 7: Bloco "Ciência & Quebra de Mito" (Slide 4 mito vs evidência, Slide 5 mecanismo científico real, Slide 6 dado/estudo verificado do material-base, Slide 7 cena cotidiana escolar claramente sinalizada como ilustrativa)
- Slide 8: Bloco "Experiência & Aplicação" (Slide 8 micro-prática experiencial de 60 segundos em sala)

${sharedSlideRules}

RETORNE APENAS UM OBJETO JSON VÁLIDO:
{
  "deckTitle": "string",
  "deckSubtitle": "string",
  "durationLabel": "50 min · 15 slides",
  "slides": [
    {
      "slideNumber": 1,
      "block": "Abertura & Atenção",
      "headline": "string",
      "onScreenBullets": ["string", "string"],
      "infographicType": "stat_highlight",
      "infographicTitle": "string",
      "infographicItems": [{ "label": "string", "value": "string" }, { "label": "string", "value": "string" }],
      "teacherNarrative": "string",
      "neuroPrinciple": "string",
      "visualTheme": "classroom",
      "hollywoodImagePrompt": "string",
      "sourceCitation": "string"
    }
  ]
}`;

    const batchBPrompt = `${ragPacket}

${championEnvelope}

Gere a PARTE 2 (EXATAMENTE 7 SLIDES, numerados de 9 a 15) de uma apresentação completa de 15 slides:
- Slides 9 a 11: Bloco "Experiência & Aplicação" (Slide 9 passo a passo da prática de 60s, Slide 10 aplicação cotidiana/escolar alinhada à BNCC/CASEL, Slide 11 plano WOOP / Se–Então)
- Slides 12 a 15: Bloco "Consolidação & Ação" (Slide 12 infográfico-síntese de 3 pilares, Slide 13 missão prática de 7 dias, Slide 14 convite para a Provinha da Alegria com nota na hora e Diplominha, Slide 15 pacto final inspirador + rede de apoio CVV 188)

${sharedSlideRules}

RETORNE APENAS UM OBJETO JSON VÁLIDO:
{
  "slides": [
    {
      "slideNumber": 9,
      "block": "Experiência & Aplicação",
      "headline": "string",
      "onScreenBullets": ["string", "string"],
      "infographicType": "steps_3",
      "infographicTitle": "string",
      "infographicItems": [{ "label": "string", "value": "string" }, { "label": "string", "value": "string" }],
      "teacherNarrative": "string",
      "neuroPrinciple": "string",
      "visualTheme": "flow",
      "hollywoodImagePrompt": "string",
      "sourceCitation": "string"
    }
  ]
}`;

    try {
      // Parallel 2-batch generation: cuts 15-slide latency from >75s monolithic call to ~12-20s
      const [batchA, batchB] = await Promise.all([
        generateStructuredJson(ai, {
          systemInstruction,
          prompt: batchAPrompt,
          timeoutMs: 42000,
        }),
        generateStructuredJson(ai, {
          systemInstruction,
          prompt: batchBPrompt,
          timeoutMs: 42000,
        }),
      ]);

      const parsedA = parseJsonSafe<Record<string, unknown>>(batchA.text);
      const parsedB = parseJsonSafe<Record<string, unknown>>(batchB.text);
      const slidesA = Array.isArray(parsedA?.slides) ? parsedA.slides : [];
      const slidesB = Array.isArray(parsedB?.slides) ? parsedB.slides : [];

      const mergedRaw: Record<string, unknown> = {
        deckTitle: parsedA?.deckTitle,
        deckSubtitle: parsedA?.deckSubtitle,
        durationLabel: parsedA?.durationLabel,
        slides: [...slidesA.slice(0, 8), ...slidesB.slice(0, 7)],
      };

      const data = normalizeGeneratedSlideDeck(mergedRaw, modules);

      if (!data || data.slides.length === 0) {
        res.status(502).json({
          error: "A resposta estruturada dos 15 slides veio incompleta. Tente gerar novamente.",
        });
        return;
      }

      // Ensure strict sequential numbering 1..N after merge
      data.slides = data.slides.map((s, idx) => ({ ...s, slideNumber: idx + 1 }));

      res.json({
        ok: true,
        model: batchA.model,
        sourcesUsed: modules.map((m) => `${m.numberLabel} · ${m.title}`),
        deck: data,
      });
    } catch (err) {
      console.error("[/api/educator-studio/generate-slides] error:", err);
      const { status, error } = classifyError(err);
      res.status(status).json({ error });
    }
  });

  // 2. Native Studio Visual Artifacts (Infographic with 6 Visual Styles, Mind Map, 50-min Study Guide, Briefing & FAQ)
  const artifactRequestSchema = baseNotebookRequestSchema.extend({
    artifactType: z.enum(["infographic", "mind_map", "study_guide", "faq_briefing"]),
    visualStyle: z
      .enum([
        "minimalista",
        "argila_3d",
        "aquarela",
        "caderno_esboco",
        "isometrico",
        "revista_cientifica",
      ])
      .optional()
      .default("minimalista"),
    orientation: z.enum(["portrait", "landscape", "square"]).optional().default("portrait"),
    detailLevel: z.enum(["conciso", "equilibrado", "detalhado"]).optional().default("equilibrado"),
  });

  router.post("/generate-artifact", requireStudioAuth, async (req, res) => {
    const parsed = artifactRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Parâmetros inválidos para o material do estúdio." });
      return;
    }

    const modules = resolveSelectedModules(parsed.data.moduleKeys);
    if (modules.length === 0) {
      res.status(400).json({ error: "Selecione pelo menos um módulo válido." });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: "Serviço de criação temporariamente indisponível. Tente novamente em instantes.",
      });
      return;
    }

    const ragPacket = buildGroundedRagPacket(
      modules,
      parsed.data.audience,
      parsed.data.schoolName,
      parsed.data.customGoal,
      parsed.data.customSources,
      parsed.data.lessonFocus,
    );

    const artifactSchema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        subtitle: { type: Type.STRING },
        heroStat: { type: Type.STRING },
        heroStatLabel: { type: Type.STRING },
        executiveLead: { type: Type.STRING },
        sections: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              heading: { type: Type.STRING },
              tag: { type: Type.STRING },
              highlightStat: { type: Type.STRING },
              summary: { type: Type.STRING },
              items: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ["heading", "tag", "summary", "items"],
          },
        },
        microPractice60s: { type: Type.STRING },
        citations: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
      required: [
        "title",
        "subtitle",
        "heroStat",
        "heroStatLabel",
        "executiveLead",
        "sections",
        "microPractice60s",
        "citations",
      ],
    };

    const detailGuidance =
      parsed.data.detailLevel === "conciso"
        ? "NÍVEL CONCISO: frases bem curtas (máximo 12 palavras por item) e exatamente 2 itens por bloco para leitura em 15 segundos."
        : parsed.data.detailLevel === "detalhado"
          ? "NÍVEL DETALHADO: 3 itens ricos por bloco, trazendo explicações práticas e exemplos concretos para aplicar em sala."
          : "NÍVEL EQUILIBRADO: 2 a 3 itens objetivos por bloco, fácil de escanear no mural ou projetor.";

    const artifactDirectives: Record<z.infer<typeof artifactRequestSchema>["artifactType"], string> =
      {
        infographic:
          `Crie um INFOGRÁFICO VISUAL DE MURAL em exatamente 4 blocos escaneáveis (1. O Mito vs. Ciência; 2. Como Funciona na Prática; 3. Hábitos Comprovados; 4. Desafio da Semana). Preencha heroStat com um destaque curto real (ex.: '85 anos', '5 Pilares', '60 seg') e heroStatLabel explicando esse destaque. Em cada bloco preencha highlightStat com um marcador visual curto. ${detailGuidance}`,
        mind_map:
          `Crie um MAPA VISUAL HIERÁRQUICO em 4 ramos principais conectando conceito científico, exemplo escolar e ação prática. Preencha heroStat com '4 Ramos' e heroStatLabel com o foco central. ${detailGuidance}`,
        study_guide:
          `Crie um PLANO DE AULA PRÁTICO DE 50 MINUTOS dividido em 4 blocos cronometrados (tag = '00–10 min', '10–25 min', '25–40 min', '40–50 min'), com condução clara, perguntas para a turma e conexão BNCC/CASEL. Preencha heroStat com '50 min'. ${detailGuidance}`,
        faq_briefing:
          `Crie um GUIA RÁPIDO PARA FAMÍLIAS E GESTÃO em 4 blocos respondendo às principais dúvidas (base científica, tempo em sala, proteção LGPD Art. 14 e como apoiar em casa). Preencha heroStat com '4 Chaves'. ${detailGuidance}`,
      };

    const artifactFormatLabels: Record<
      z.infer<typeof artifactRequestSchema>["artifactType"],
      string
    > = {
      infographic: "Infográfico Editorial de Mural (4 Blocos Escaneáveis)",
      mind_map: "Mapa Mental Hierárquico em 4 Ramos",
      study_guide: "Plano de Aula Prático de 50 Minutos (BNCC/CASEL)",
      faq_briefing: "Guia Rápido para Famílias e Gestão Escolar",
    };

    const championEnvelope = buildSevenLayerChampionEnvelope({
      mediaFormatLabel: artifactFormatLabels[parsed.data.artifactType],
      visualStyleLabel:
        STYLE_LABEL_BY_ID.get(parsed.data.visualStyle) ?? parsed.data.visualStyle,
      freePrompt: parsed.data.freePrompt,
      superPromptId: parsed.data.superPromptId,
      lessonFocus: parsed.data.lessonFocus,
      audienceLabel: AUDIENCE_META[parsed.data.audience].label,
      moduleTitle: modules[0]?.title ?? "Ciência do Bem-Estar",
    });

    try {
      const { text: raw, model: usedModel } = await generateStructuredJson(ai, {
        systemInstruction:
          "Você é o Estúdio Criativo do Instituto Felicidade para Todos. Gere materiais educacionais claros, luminosos, visuais e cientificamente rigorosos em português do Brasil, estritamente baseados nas fontes fornecidas, sem jargões técnicos desnecessários.",
        prompt: `${ragPacket}\n\n${championEnvelope}\n\nTAREFA:\n${artifactDirectives[parsed.data.artifactType]}`,
        responseSchema: artifactSchema,
        timeoutMs: 45000,
      });

      const artifact = parseJsonSafe<Record<string, unknown>>(raw);
      if (!artifact) {
        res.status(502).json({ error: "Não foi possível estruturar o material. Tente novamente." });
        return;
      }

      res.json({
        ok: true,
        artifactType: parsed.data.artifactType,
        visualStyle: parsed.data.visualStyle,
        orientation: parsed.data.orientation,
        detailLevel: parsed.data.detailLevel,
        model: usedModel,
        sourcesUsed: modules.map((m) => `${m.numberLabel} · ${m.title}`),
        artifact,
      });
    } catch (err) {
      console.error("[/api/educator-studio/generate-artifact] error:", err);
      const { status, error } = classifyError(err);
      res.status(status).json({ error });
    }
  });

  // 3. Real Multi-Speaker Podcast-Aula (2 Brazilian Educator Voices via gemini-3.8-flash-tts)
  router.post("/generate-podcast", requireStudioAuth, async (req, res) => {
    const parsed = baseNotebookRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Parâmetros inválidos para criação do Podcast-Aula." });
      return;
    }

    const modules = resolveSelectedModules(parsed.data.moduleKeys);
    if (modules.length === 0) {
      res.status(400).json({ error: "Selecione pelo menos um módulo válido." });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: "Serviço de criação temporariamente indisponível. Tente novamente em instantes.",
      });
      return;
    }

    const ragPacket = buildGroundedRagPacket(
      modules,
      parsed.data.audience,
      parsed.data.schoolName,
      parsed.data.customGoal,
      parsed.data.customSources,
      parsed.data.lessonFocus,
    );

    const scriptSchema = {
      type: Type.OBJECT,
      properties: {
        episodeTitle: { type: Type.STRING },
        episodeSummary: { type: Type.STRING },
        turns: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              speaker: {
                type: Type.STRING,
                description: "Strictly 'Clara' or 'Lucas'",
              },
              line: { type: Type.STRING },
            },
            required: ["speaker", "line"],
          },
        },
        citations: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
      required: ["episodeTitle", "episodeSummary", "turns", "citations"],
    };

    const championEnvelope = buildSevenLayerChampionEnvelope({
      mediaFormatLabel: "Podcast-Aula em 2 Vozes (Clara e Lucas · Áudio WAV PT-BR)",
      visualStyleLabel: "Roteiro Conversacional Caloroso & Radiofônico",
      freePrompt: parsed.data.freePrompt,
      superPromptId: parsed.data.superPromptId,
      lessonFocus: parsed.data.lessonFocus,
      audienceLabel: AUDIENCE_META[parsed.data.audience].label,
      moduleTitle: modules[0]?.title ?? "Ciência do Bem-Estar",
    });

    try {
      // Stage 1: Generate grounded Brazilian Portuguese dual-speaker Podcast-Aula screenplay
      const { text: rawScript } = await generateStructuredJson(ai, {
        systemInstruction:
          "Você é roteirista premiado de Podcast-Aula educacional em português do Brasil natural, caloroso, criativo e cientificamente rigoroso (PAA v4.0).",
        prompt: `${ragPacket}

${championEnvelope}

Crie um roteiro criativo de PODCAST-AULA (~1 a 1,5 minuto) entre dois educadores brasileiros carismáticos:
- "Clara": professora especialista em ciência da aprendizagem, calorosa, curiosa e envolvente.
- "Lucas": coordenador pedagógico bem-humorado, prático e conectado ao cotidiano da escola.

REGRAS DO ROTEIRO DE PODCAST-AULA:
- Exatamente 6 falas alternadas entre "Clara" e "Lucas".
- Cada fala deve ter entre 14 e 24 palavras (ritmo natural de conversa real, sem leitura mecânica).
- Fala 1 (Gancho): abra com uma pergunta instigante ou cena cotidiana escolar que dá vontade de continuar ouvindo.
- Meio: traga 1 descoberta científica real do material-base + 1 micro-convite prático de 30 segundos para testar na hora.
- Final: feche com 1 frase memorável e convite acolhedor para a turma aprofundar ou testar na Provinha da Alegria.
- Use apenas texto limpo falado em português natural (sem marcações markdown, sem asteriscos, sem colchetes e sem jargões técnicos).`,
        responseSchema: scriptSchema,
        timeoutMs: 35000,
      });

      const script = parseJsonSafe<{
        episodeTitle: string;
        episodeSummary: string;
        turns: Array<{ speaker: string; line: string }>;
        citations: string[];
      }>(rawScript);

      if (!script || !Array.isArray(script.turns) || script.turns.length < 2) {
        res.status(502).json({
          error: "Não foi possível gerar o roteiro do Podcast-Aula agora. Tente novamente.",
        });
        return;
      }

      const normalizedTurns = script.turns.slice(0, 6).map((t, idx) => ({
        speaker:
          t.speaker === "Lucas" || (t.speaker !== "Clara" && idx % 2 === 1) ? "Lucas" : "Clara",
        line: normalizeTextForTts(String(t.line ?? "")).slice(0, 260),
      }));

      // Stage 2: Resilient multi-speaker TTS cascade (gemini-3.8-flash-tts -> single-part multiSpeaker -> gemini-3.8-flash-lite-tts)
      const ttsParts = normalizedTurns.map((turn) => ({
        text: `${turn.speaker}: ${turn.line}`,
        speechMetadata: {
          speaker: turn.speaker,
          style:
            turn.speaker === "Clara"
              ? "Warm, articulate, upbeat Brazilian Portuguese educator and podcast host"
              : "Curious, warm, energetic Brazilian Portuguese school coordinator and co-host",
        },
      }));

      const dialogueTranscript = normalizedTurns
        .map((turn) => `${turn.speaker}: ${turn.line}`)
        .join("\n");

      const multiSpeakerConfig = {
        responseModalities: ["AUDIO"],
        speechConfig: {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: [
              {
                speaker: "Clara",
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: "Kore" },
                },
              },
              {
                speaker: "Lucas",
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: "Puck" },
                },
              },
            ],
          },
        },
        abortSignal: AbortSignal.timeout(45000),
      };

      const ttsAi = createGeminiClient("v1beta") ?? ai;
      let audioResponse;
      let usedTtsModel = TTS_PODCAST_MODEL;

      const tryTts = async (
        model: string,
        contents: Array<{ role: string; parts: Array<Record<string, unknown>> }>,
        config: Record<string, unknown>,
      ) => {
        let lastErr: unknown;
        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            return await ttsAi.models.generateContent({
              model,
              contents: contents as never,
              config: config as never,
            });
          } catch (err) {
            lastErr = err;
            const msg = err instanceof Error ? err.message : String(err);
            const isTransient503 =
              msg.includes("503") || msg.includes("UNAVAILABLE") || msg.includes("high demand");
            if (isTransient503 && attempt < 2) {
              await new Promise((r) => setTimeout(r, 1200 * (attempt + 1)));
              continue;
            }
            throw err;
          }
        }
        throw lastErr;
      };

      try {
        audioResponse = await tryTts(
          TTS_PODCAST_MODEL,
          [{ role: "user", parts: ttsParts }],
          multiSpeakerConfig,
        );
      } catch (firstTtsErr) {
        console.warn(
          "[/api/educator-studio/generate-podcast] Primary multi-part TTS failed, trying single-part multi-speaker:",
          (firstTtsErr as { message?: string })?.message?.slice(0, 220) ?? firstTtsErr,
        );
        try {
          audioResponse = await tryTts(
            TTS_PODCAST_MODEL,
            [{ role: "user", parts: [{ text: dialogueTranscript }] }],
            multiSpeakerConfig,
          );
        } catch (secondTtsErr) {
          console.warn(
            "[/api/educator-studio/generate-podcast] Multi-speaker TTS failed, falling back to single narrator flash-lite-tts:",
            (secondTtsErr as { message?: string })?.message?.slice(0, 220) ?? secondTtsErr,
          );
          usedTtsModel = TTS_FALLBACK_MODEL;
          const narratorText = normalizeTextForTts(
            `${script.episodeTitle}. ${normalizedTurns.map((t) => t.line).join(" ")}`,
          );
          audioResponse = await tryTts(
            TTS_FALLBACK_MODEL,
            [
              {
                role: "user",
                parts: [
                  {
                    text: narratorText,
                    speechMetadata: {
                      style:
                        "Warm, engaging, upbeat Brazilian Portuguese educator podcast presenter with bright natural smile, crisp articulation, lively pace",
                    },
                  },
                ],
              },
            ],
            {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: "Kore" },
                },
              },
              abortSignal: AbortSignal.timeout(45000),
            },
          );
        }
      }

      const audioPart = audioResponse.candidates?.[0]?.content?.parts?.find(
        (p) => p.inlineData?.data,
      );
      const audioBase64 = audioPart?.inlineData?.data;
      const mimeType = audioPart?.inlineData?.mimeType || "audio/wav";

      if (!audioBase64) {
        res.status(502).json({
          error:
            "O roteiro foi criado, mas o sintetizador de áudio não retornou o arquivo WAV. Tente novamente.",
        });
        return;
      }

      res.json({
        ok: true,
        model: usedTtsModel,
        sourcesUsed: modules.map((m) => `${m.numberLabel} · ${m.title}`),
        episodeTitle: script.episodeTitle,
        episodeSummary: script.episodeSummary,
        transcript: normalizedTurns,
        citations: script.citations ?? [],
        audioBase64,
        mimeType,
      });
    } catch (err) {
      console.error("[/api/educator-studio/generate-podcast] error:", err);
      const { status, error } = classifyError(err);
      res.status(status).json({ error });
    }
  });

  // 4. Source-Grounded NotebookLM Chat
  const chatRequestSchema = baseNotebookRequestSchema.extend({
    question: z.string().trim().min(2).max(1000),
    history: z
      .array(
        z.object({
          role: z.enum(["user", "assistant"]),
          content: z.string().trim().min(1).max(1200),
        }),
      )
      .max(8)
      .optional()
      .default([]),
  });

  router.post("/chat", requireStudioAuth, async (req, res) => {
    const parsed = chatRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Envie uma pergunta válida para consultar as fontes." });
      return;
    }

    const modules = resolveSelectedModules(parsed.data.moduleKeys);
    if (modules.length === 0) {
      res.status(400).json({ error: "Selecione pelo menos um módulo como fonte do caderno." });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: "Motor Gemini não configurado (GEMINI_API_KEY ausente em Settings > Secrets).",
      });
      return;
    }

    const ragPacket = buildGroundedRagPacket(
      modules,
      parsed.data.audience,
      parsed.data.schoolName,
      parsed.data.customGoal,
      parsed.data.customSources,
      parsed.data.lessonFocus,
    );

    const chatSchema = {
      type: Type.OBJECT,
      properties: {
        answerMarkdown: { type: Type.STRING },
        citations: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        suggestedFollowUps: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
      required: ["answerMarkdown", "citations", "suggestedFollowUps"],
    };

    const historyText =
      parsed.data.history.length > 0
        ? "\n\n### HISTÓRICO RECENTE DA CONVERSA\n" +
          parsed.data.history
            .map((h) => `${h.role === "user" ? "Educador" : "Assistente da Aula"}: ${h.content}`)
            .join("\n")
        : "";

    const championEnvelope = buildSevenLayerChampionEnvelope({
      mediaFormatLabel: "Consultoria Pedagógica com Fontes Oficiais (Chat RAG)",
      freePrompt: parsed.data.freePrompt,
      superPromptId: parsed.data.superPromptId,
      lessonFocus: parsed.data.lessonFocus,
      audienceLabel: AUDIENCE_META[parsed.data.audience].label,
      moduleTitle: modules[0]?.title ?? "Ciência do Bem-Estar",
    });

    try {
      const { text: raw, model: usedModel } = await generateStructuredJson(ai, {
        systemInstruction:
          "Você é o Assistente Pedagógico da Aula do Instituto Felicidade para Todos. Responda com clareza amigável, sem jargões técnicos, e com rigor científico PAA v4.0 usando exclusivamente os materiais oficiais da aula selecionada. Se algo não estiver no material, declare isso com transparência.",
        prompt: `${ragPacket}\n\n${championEnvelope}${historyText}\n\n### PERGUNTA DO EDUCADOR / GESTOR\n${parsed.data.question}\n\nEntregue uma resposta clara em markdown (máximo 220 palavras), cite as fontes exatas utilizadas em citations e sugira 3 próximas perguntas úteis em suggestedFollowUps.`,
        responseSchema: chatSchema,
        timeoutMs: 30000,
      });

      const reply = parseJsonSafe<{
        answerMarkdown: string;
        citations: string[];
        suggestedFollowUps: string[];
      }>(raw);

      if (!reply || !reply.answerMarkdown) {
        res.status(502).json({ error: "Não foi possível obter resposta das fontes agora." });
        return;
      }

      res.json({
        ok: true,
        model: usedModel,
        answerMarkdown: reply.answerMarkdown,
        citations: reply.citations ?? [],
        suggestedFollowUps: (reply.suggestedFollowUps ?? []).slice(0, 3),
      });
    } catch (err) {
      console.error("[/api/educator-studio/chat] error:", err);
      const { status, error } = classifyError(err);
      res.status(status).json({ error });
    }
  });

  return router;
}
