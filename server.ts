import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { z } from "zod";
import {
  buildCrisisReply,
  buildStreamSystemPrompt,
  buildStructuredSystemPrompt,
  buildVerifiedFallbackReply,
  isCrisisMessage,
  resolveRouteSkill,
  sanitizeCtaRoute,
  type AlegriaStructuredReply,
  type ChatMenuTab,
  type CognitiveDepth,
} from "./server/alegria-skills.ts";
import {
  deletePermaLead,
  getAdminAuthStatus,
  issueAdminBearerToken,
  listPermaLeads,
  serializePermaLeadsToCsv,
  setupInitialAdminPasscode,
  upsertPermaLead,
  verifyAdminBearerToken,
  verifyAdminPasscode,
} from "./server/perma-leads-store.ts";
import { requireAlegriaAccess, resolveAlegriaAccessConfig } from "./server/alegria-access.ts";
import {
  createAlegriaAiClient,
  describeMissingAiConfig,
  isAlegriaAiConfigured,
  resolveAlegriaAiConfig,
} from "./server/alegria-provider.ts";
import { decideAlegriaAiRoute } from "./server/alegria-free-tier-guard.ts";
import {
  createEcosystemLead,
  deleteEcosystemLead,
  exportEcosystemLeadsCsv,
  listEcosystemLeads,
  updateEcosystemLead,
} from "./server/ecosystem-leads-store.ts";
import type {
  EcosystemLeadCategory,
  EcosystemLeadStage,
} from "./src/lib/leads/ecosystemLeadsEngine.ts";
import {
  createFamilyEngagement,
  deleteFamilyEngagement,
  exportFamilyEngagementsCsv,
  listFamilyEngagements,
} from "./server/family-engagement-store.ts";
import { createNr1Router } from "./server/nr1/nr1-router.ts";
import { createSaasRouter } from "./server/saas/saas-router.ts";
import { createEducatorStudioRouter } from "./server/educator-studio/educator-studio-router.ts";
import { createCityStudioRouter } from "./server/city-studio/city-studio-router.ts";
import { createBrasiliaRouter } from "./server/brasilia/brasilia-router.ts";
import { createKnowledgeGovernanceRouter } from "./server/knowledge-governance/knowledge-governance-router.ts";
import { createWellbeingReelRouter } from "./server/wellbeing-reel/wellbeing-reel-router.ts";
import {
  getKnowledgeCorpusStats,
  retrieveGroundedContext,
  searchCanonicalKnowledge,
} from "./src/lib/knowledge/index.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolvePort(): number {
  const portFlagIdx = process.argv.indexOf("--port");
  if (portFlagIdx !== -1 && process.argv[portFlagIdx + 1]) {
    const cliPort = Number(process.argv[portFlagIdx + 1]);
    if (Number.isFinite(cliPort) && cliPort > 0) return cliPort;
  }
  const eqPortArg = process.argv.find((arg) => arg.startsWith("--port="));
  if (eqPortArg) {
    const cliPort = Number(eqPortArg.slice("--port=".length));
    if (Number.isFinite(cliPort) && cliPort > 0) return cliPort;
  }
  const envPort = Number(process.env.PORT);
  return Number.isFinite(envPort) && envPort > 0 ? envPort : 3000;
}

const PORT = resolvePort();
// Provedor, camada (gratuita/paga) e modelos vêm de variáveis de ambiente
// (ver server/alegria-provider.ts). Trocar para o Vertex AI não exige código.
const ALEGRIA_AI = resolveAlegriaAiConfig();
const GEMINI_MODEL = ALEGRIA_AI.model;
const GEMINI_FALLBACK_MODEL = ALEGRIA_AI.fallbackModel;
// Tempo máximo de espera por resposta da IA (o modelo principal pode demorar
// mais que 12 s em horários de pico; com limite curto a resposta era perdida).
const GEMINI_PRIMARY_TIMEOUT_MS = 35_000;
const GEMINI_STREAM_TIMEOUT_MS = 45_000;
const GEMINI_FALLBACK_TIMEOUT_MS = 35_000;
const GEMINI_FALLBACK_STREAM_TIMEOUT_MS = 45_000;

function createGeminiClient(): GoogleGenAI | null {
  return createAlegriaAiClient(ALEGRIA_AI);
}

function isAuthOrBillingError(err: unknown): boolean {
  const errObj = err as { status?: number; message?: string } | null;
  const status = typeof errObj?.status === "number" ? errObj.status : 0;
  const msg = typeof errObj?.message === "string" ? errObj.message : String(err);
  return (
    status === 401 ||
    status === 403 ||
    msg.includes("API_KEY_INVALID") ||
    msg.includes("PERMISSION_DENIED")
  );
}

function isTransientOverloadError(err: unknown): boolean {
  const errObj = err as { status?: number; message?: string } | null;
  const status = typeof errObj?.status === "number" ? errObj.status : 0;
  const msg = typeof errObj?.message === "string" ? errObj.message : String(err);
  return (
    status === 503 ||
    status === 429 ||
    msg.includes("UNAVAILABLE") ||
    msg.includes("RESOURCE_EXHAUSTED")
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateContentResilient(
  ai: GoogleGenAI,
  params: {
    contents: Array<{ role: string; parts: Array<{ text: string }> }>;
    systemInstruction: string;
    responseMimeType?: string;
  },
) {
  const callPrimary = () =>
    ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: params.contents,
      config: {
        systemInstruction: params.systemInstruction,
        ...(params.responseMimeType ? { responseMimeType: params.responseMimeType } : {}),
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
        abortSignal: AbortSignal.timeout(GEMINI_PRIMARY_TIMEOUT_MS),
      },
    });

  try {
    return await callPrimary();
  } catch (primaryErr) {
    if (isAuthOrBillingError(primaryErr)) {
      throw primaryErr;
    }
    if (isTransientOverloadError(primaryErr)) {
      await sleep(800);
      try {
        return await callPrimary();
      } catch (retryErr) {
        if (isAuthOrBillingError(retryErr)) {
          throw retryErr;
        }
      }
    }
    console.info(
      `[Gemini] Primary model ${GEMINI_MODEL} unavailable, failing over to ${GEMINI_FALLBACK_MODEL}:`,
      (primaryErr as { message?: string })?.message ?? primaryErr,
    );
    return await ai.models.generateContent({
      model: GEMINI_FALLBACK_MODEL,
      contents: params.contents,
      config: {
        systemInstruction: params.systemInstruction,
        ...(params.responseMimeType ? { responseMimeType: params.responseMimeType } : {}),
        abortSignal: AbortSignal.timeout(GEMINI_FALLBACK_TIMEOUT_MS),
      },
    });
  }
}

async function generateStreamResilient(
  ai: GoogleGenAI,
  params: {
    contents: Array<{ role: string; parts: Array<{ text: string }> }>;
    systemInstruction: string;
  },
) {
  const callPrimaryStream = () =>
    ai.models.generateContentStream({
      model: GEMINI_MODEL,
      contents: params.contents,
      config: {
        systemInstruction: params.systemInstruction,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
        abortSignal: AbortSignal.timeout(GEMINI_STREAM_TIMEOUT_MS),
      },
    });

  try {
    return await callPrimaryStream();
  } catch (primaryErr) {
    if (isAuthOrBillingError(primaryErr)) {
      throw primaryErr;
    }
    if (isTransientOverloadError(primaryErr)) {
      await sleep(800);
      try {
        return await callPrimaryStream();
      } catch (retryErr) {
        if (isAuthOrBillingError(retryErr)) {
          throw retryErr;
        }
      }
    }
    console.info(
      `[Gemini Stream] Primary model ${GEMINI_MODEL} unavailable, failing over to ${GEMINI_FALLBACK_MODEL}:`,
      (primaryErr as { message?: string })?.message ?? primaryErr,
    );
    return await ai.models.generateContentStream({
      model: GEMINI_FALLBACK_MODEL,
      contents: params.contents,
      config: {
        systemInstruction: params.systemInstruction,
        abortSignal: AbortSignal.timeout(GEMINI_FALLBACK_STREAM_TIMEOUT_MS),
      },
    });
  }
}

interface IncomingHistoryItem {
  role: "user" | "assistant";
  content: string;
}

function sanitizeHistory(raw: unknown): IncomingHistoryItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(-10)
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const record = item as Record<string, unknown>;
      const role = record.role === "assistant" ? "assistant" : "user";
      const content = typeof record.content === "string" ? record.content.trim().slice(0, 1400) : "";
      if (!content) return null;
      return { role, content };
    })
    .filter((item): item is IncomingHistoryItem => item !== null);
}

function extractJsonObject(rawText: string): Record<string, unknown> | null {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  try {
    const parsed = JSON.parse(cleaned) as unknown;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      try {
        const sliced = JSON.parse(cleaned.slice(start, end + 1)) as unknown;
        if (sliced && typeof sliced === "object" && !Array.isArray(sliced)) {
          return sliced as Record<string, unknown>;
        }
      } catch {
        return null;
      }
    }
  }
  return null;
}

function coerceStructuredReply(
  parsed: Record<string, unknown>,
  pathname: string,
  skillTitle: string,
  fallback: AlegriaStructuredReply,
): AlegriaStructuredReply {
  const empathyLead =
    typeof parsed.empathyLead === "string" && parsed.empathyLead.trim().length > 4
      ? parsed.empathyLead.trim().slice(0, 180)
      : fallback.empathyLead;

  const body =
    typeof parsed.body === "string" && parsed.body.trim().length > 12
      ? parsed.body.trim().slice(0, 1600)
      : fallback.body;

  const citations = Array.isArray(parsed.citations)
    ? parsed.citations
        .filter((c): c is string => typeof c === "string" && c.trim().length > 2)
        .map((c) => c.trim().slice(0, 60))
        .slice(0, 4)
    : [];

  let table: AlegriaStructuredReply["table"];
  if (parsed.table && typeof parsed.table === "object") {
    const t = parsed.table as Record<string, unknown>;
    const headers = Array.isArray(t.headers)
      ? t.headers.filter((h): h is string => typeof h === "string" && h.trim().length > 0).slice(0, 4)
      : [];
    const rows = Array.isArray(t.rows)
      ? t.rows
          .filter((r): r is unknown[] => Array.isArray(r) && r.length > 0)
          .map((r) => r.slice(0, headers.length || 3).map((cell) => String(cell ?? "").trim().slice(0, 120)))
          .slice(0, 5)
      : [];
    if (headers.length >= 2 && rows.length >= 1) {
      table = {
        caption: typeof t.caption === "string" && t.caption.trim() ? t.caption.trim().slice(0, 90) : "Resumo estruturado",
        headers,
        rows,
      };
    }
  }

  let learningCard: AlegriaStructuredReply["learningCard"];
  if (parsed.learningCard && typeof parsed.learningCard === "object") {
    const lc = parsed.learningCard as Record<string, unknown>;
    if (typeof lc.concept === "string" && typeof lc.practice === "string" && lc.concept.trim() && lc.practice.trim()) {
      learningCard = {
        concept: lc.concept.trim().slice(0, 100),
        duration: typeof lc.duration === "string" && lc.duration.trim() ? lc.duration.trim().slice(0, 20) : "60s",
        practice: lc.practice.trim().slice(0, 320),
        evidence:
          typeof lc.evidence === "string" && lc.evidence.trim()
            ? lc.evidence.trim().slice(0, 180)
            : "Base científica verificada Minha Felicidade",
      };
    }
  }

  const rawCtas = Array.isArray(parsed.ctas) ? parsed.ctas : [];
  const ctas = rawCtas
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const c = item as Record<string, unknown>;
      const label = typeof c.label === "string" ? c.label.trim().slice(0, 56) : "";
      const rawTo = typeof c.to === "string" ? c.to : "/";
      if (!label) return null;
      const safe = sanitizeCtaRoute(rawTo, pathname);
      const variant: "primary" | "secondary" | "outline" =
        c.variant === "primary" || c.variant === "secondary" || c.variant === "outline"
          ? c.variant
          : "primary";
      return {
        label,
        to: safe.to,
        variant,
        actionType: safe.actionType,
      };
    })
    .filter((c): c is NonNullable<typeof c> => c !== null)
    .slice(0, 2);

  const quickReplies = Array.isArray(parsed.quickReplies)
    ? parsed.quickReplies
        .filter((q): q is string => typeof q === "string" && q.trim().length > 2)
        .map((q) => q.trim().slice(0, 58))
        .slice(0, 3)
    : fallback.quickReplies;

  const sourceNote =
    typeof parsed.sourceNote === "string" && parsed.sourceNote.trim()
      ? parsed.sourceNote.trim().slice(0, 160)
      : fallback.sourceNote;

  return {
    empathyLead,
    body,
    citations,
    table,
    learningCard,
    ctas: ctas.length > 0 ? ctas : fallback.ctas,
    quickReplies: quickReplies.length > 0 ? quickReplies : fallback.quickReplies,
    showInlineLead: Boolean(parsed.showInlineLead),
    isCrisisGuardrail: false,
    sourceNote,
    skillBadge: skillTitle,
    poweredByGemini: true,
  };
}

function classifyGeminiError(err: unknown): { status: number; message: string; reason: string } {
  const errObj = err as { status?: number; message?: string } | null;
  const status = typeof errObj?.status === "number" ? errObj.status : 502;
  const rawMsg = typeof errObj?.message === "string" ? errObj.message : String(err);
  const safeReason = rawMsg.replace(/AIza[0-9A-Za-z_-]{10,}/g, "[REDACTED]").slice(0, 260);

  if (status === 429 || rawMsg.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message:
        "Limite temporário de requisições da IA Gemini atingido. Aguarde alguns instantes e tente novamente.",
      reason: safeReason,
    };
  }
  if (status === 403 || status === 401 || rawMsg.includes("PERMISSION_DENIED") || rawMsg.includes("API_KEY_INVALID")) {
    return {
      status: 403,
      message:
        "Não foi possível autenticar na API do Gemini. Verifique a chave GEMINI_API_KEY em Settings > Secrets.",
      reason: safeReason,
    };
  }
  return {
    status: 502,
    message: "Não foi possível obter resposta do Gemini agora. Tente novamente em instantes.",
    reason: safeReason,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "256kb" }));

  // Isolated Corporate NR-1 Backend (/api/nr1/*), Composable SaaS (/api/saas/*), Native NotebookLM Educator Studio (/api/educator-studio/*) & White-Label City Studio (/api/city-studio/*)
  app.use("/api/nr1", createNr1Router());
  app.use("/api/saas", createSaasRouter());
  app.use("/api/educator-studio", createEducatorStudioRouter());
  app.use("/api/city-studio", createCityStudioRouter());
  app.use("/api/brasilia", createBrasiliaRouter());
  app.use("/api/knowledge-governance", createKnowledgeGovernanceRouter());
  app.use("/api/wellbeing-reel", createWellbeingReelRouter());

  // Chunked 4 MiB HTTP 206 Range streaming for /assets/aistudio/*.mp4 (prevents Cloud Run 32 MiB response limit aborts)
  const MAX_VIDEO_RANGE_CHUNK = 4 * 1024 * 1024;
  app.get("/assets/aistudio/:filename", (req, res, next) => {
    const filename = req.params.filename;
    if (!/^[A-Za-z0-9._-]+\.mp4$/i.test(filename)) {
      next();
      return;
    }
    const candidates = [
      path.join(__dirname, "public", "assets", "aistudio", filename),
      path.join(__dirname, "dist", "assets", "aistudio", filename),
    ];
    const filePath = candidates.find((p) => fs.existsSync(p));
    if (!filePath) {
      next();
      return;
    }

    const stat = fs.statSync(filePath);
    const total = stat.size;
    const rangeHeader = req.headers.range;

    res.setHeader("Content-Type", "video/mp4");
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Cache-Control", "public, max-age=3600");

    if (rangeHeader) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
      if (!match) {
        res.status(416).setHeader("Content-Range", `bytes */${total}`).end();
        return;
      }
      if (!match[1] && !match[2]) {
        res.status(416).setHeader("Content-Range", `bytes */${total}`).end();
        return;
      }
      // "bytes=-N" pede os N últimos bytes do arquivo (RFC 9110, suffix range).
      const isSuffixRange = !match[1];
      const suffixLength = isSuffixRange ? Number.parseInt(match[2], 10) : 0;
      const start = isSuffixRange ? Math.max(total - suffixLength, 0) : Number.parseInt(match[1], 10);
      const requestedEnd =
        match[2] && !isSuffixRange
          ? Number.parseInt(match[2], 10)
          : isSuffixRange
            ? total - 1
            : Math.min(start + MAX_VIDEO_RANGE_CHUNK - 1, total - 1);
      if (
        !Number.isFinite(start) ||
        !Number.isFinite(requestedEnd) ||
        start < 0 ||
        start >= total ||
        requestedEnd < start
      ) {
        res.status(416).setHeader("Content-Range", `bytes */${total}`).end();
        return;
      }
      const end = Math.min(requestedEnd, start + MAX_VIDEO_RANGE_CHUNK - 1, total - 1);
      const chunkSize = end - start + 1;
      res.status(206);
      res.setHeader("Content-Range", `bytes ${start}-${end}/${total}`);
      res.setHeader("Content-Length", String(chunkSize));
      const stream = fs.createReadStream(filePath, { start, end });
      stream.on("error", () => {
        if (!res.headersSent) res.status(500).end();
      });
      stream.pipe(res);
      return;
    }

    res.status(200);
    res.setHeader("Content-Length", String(total));
    const stream = fs.createReadStream(filePath);
    stream.on("error", () => {
      if (!res.headersSent) res.status(500).end();
    });
    stream.pipe(res);
  });

  // Health probe
  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      model: GEMINI_MODEL,
      aiProvider: ALEGRIA_AI.provider,
      aiTier: ALEGRIA_AI.tier,
      aiConfigured: isAlegriaAiConfigured(ALEGRIA_AI),
      ragVersion: getKnowledgeCorpusStats().version,
    });
  });

  // 0. Audited Hybrid RAG Knowledge Search API (Read-only, PAA v2.0)
  const knowledgeSearchQuerySchema = z.object({
    q: z.string().trim().max(200).optional().default(""),
    axis: z.coerce.number().int().min(1).max(7).optional(),
    pillar: z.enum(["P", "E", "R", "M", "A", "V"]).optional(),
    persona: z.enum(["estudante", "docente", "gestor", "familia", "empresa", "geral"]).optional(),
    kind: z.enum(["all", "evidence", "ted", "practice", "driver", "action", "legal"]).optional().default("all"),
    level: z.enum(["N1", "N2", "N3", "N4"]).optional(),
    limit: z.coerce.number().int().min(1).max(20).optional().default(6),
  });

  app.get("/api/knowledge/search", (req, res) => {
    const parsed = knowledgeSearchQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: "Parâmetros de busca inválidos.",
      });
      return;
    }

    const { q, axis, pillar, persona, kind, level, limit } = parsed.data;
    const results = searchCanonicalKnowledge({
      query: q,
      axisNumber: axis,
      permaPillar: pillar,
      persona,
      kind,
      evidenceLevel: level,
      limit,
    });
    const grounded = retrieveGroundedContext({
      query: q,
      axisNumber: axis,
      permaPillar: pillar,
      persona,
      limit,
    });

    res.json({
      ok: true,
      query: q,
      activeSkills: grounded.activeSkills,
      mandatoryPaaNotes: grounded.mandatoryPaaNotes,
      totalReturned: results.length,
      results,
      corpusStats: getKnowledgeCorpusStats(),
    });
  });

  // 1. Unified Context-Aware Structured Chat (Dock across all 3 apps)
  // IA só com login e cota diária do plano (ver server/alegria-access.ts).
  const alegriaAccessConfig = resolveAlegriaAccessConfig();
  const alegriaAccess = requireAlegriaAccess(alegriaAccessConfig);

  app.post("/api/alegria/chat", alegriaAccess, async (req, res) => {
    try {
      const bodyObj = (req.body ?? {}) as Record<string, unknown>;
      const rawMessage = typeof bodyObj.message === "string" ? bodyObj.message.trim().slice(0, 1200) : "";
      const pathname = typeof bodyObj.pathname === "string" ? bodyObj.pathname.slice(0, 200) : "/";
      const rawTab = typeof bodyObj.activeTab === "string" ? bodyObj.activeTab : "pagina";
      const activeTab: ChatMenuTab =
        rawTab === "comparar" || rawTab === "pratica" || rawTab === "escolas" ? rawTab : "pagina";
      const rawDepth = typeof bodyObj.depth === "string" ? bodyObj.depth : "direto";
      const depth: CognitiveDepth =
        rawDepth === "academico" || rawDepth === "pratico" || rawDepth === "socratico"
          ? rawDepth
          : "direto";
      const history = sanitizeHistory(bodyObj.history);

      if (!rawMessage) {
        res.status(400).json({ error: "Envie uma mensagem válida." });
        return;
      }

      const routeSkill = resolveRouteSkill(pathname);

      // Priority Zero: Immediate Crisis Guardrail before any AI/marketing branch
      if (isCrisisMessage(rawMessage)) {
        res.json(buildCrisisReply(routeSkill.skillTitle));
        return;
      }

      const fallback = buildVerifiedFallbackReply(rawMessage, pathname, activeTab);

      // Camada gratuita: só adultos e sem conteúdo sensível chegam ao modelo
      // (ver server/alegria-free-tier-guard.ts). O resto recebe o acervo verificado.
      const aiRoute = await decideAlegriaAiRoute({
        provider: ALEGRIA_AI.provider,
        tier: ALEGRIA_AI.tier,
        authorizationHeader: req.headers.authorization,
        accessConfig: alegriaAccessConfig,
        userTexts: [rawMessage, ...history.filter((m) => m.role === "user").map((m) => m.content)],
      });
      if (aiRoute.mode === "verified") {
        res.json({ ...fallback, servedBy: "acervo-verificado", servedReason: aiRoute.reason });
        return;
      }

      const ai = createGeminiClient();
      if (!ai) {
        res.status(503).json({ error: describeMissingAiConfig(ALEGRIA_AI) });
        return;
      }

      const safeMessage = aiRoute.prepare(rawMessage);
      const systemInstruction = buildStructuredSystemPrompt(routeSkill, activeTab, safeMessage, pathname, depth);
      const contents = [
        ...history.map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: aiRoute.prepare(m.content) }],
        })),
        {
          role: "user",
          parts: [{ text: safeMessage }],
        },
      ];

      const response = await generateContentResilient(ai, {
        contents,
        systemInstruction,
        responseMimeType: "application/json",
      });

      const rawText = response.text ?? "";
      const parsed = extractJsonObject(rawText);
      if (!parsed) {
        res.json({
          ...fallback,
          body: rawText.trim().slice(0, 1400) || fallback.body,
          poweredByGemini: true,
        });
        return;
      }

      const reply = coerceStructuredReply(parsed, pathname, routeSkill.skillTitle, fallback);
      res.json(reply);
    } catch (err) {
      console.error("[/api/alegria/chat] Gemini API error:", err);
      const { status, message, reason } = classifyGeminiError(err);
      res.status(status).json({ error: message, reason });
    }
  });

  // 2. Real-Time SSE Streaming Chat (Hero AlegrIA LIVE, /alegria, Curso 7 Eixos study hero)
  app.post("/api/alegria/stream", alegriaAccess, async (req, res) => {
    const bodyObj = (req.body ?? {}) as Record<string, unknown>;
    const messages = sanitizeHistory(bodyObj.messages);
    const pathname = typeof bodyObj.pathname === "string" ? bodyObj.pathname.slice(0, 200) : "/ciencia-do-bem-estar";
    const rawDepth = typeof bodyObj.depth === "string" ? bodyObj.depth : "direto";
    const depth: CognitiveDepth =
      rawDepth === "academico" || rawDepth === "pratico" || rawDepth === "socratico"
        ? rawDepth
        : "direto";
    const moduleContext =
      typeof bodyObj.moduleContext === "string"
        ? bodyObj.moduleContext.trim().slice(0, 600)
        : typeof bodyObj.context === "string"
          ? bodyObj.context.trim().slice(0, 600)
          : undefined;

    const lastUserMessage = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
    if (!lastUserMessage) {
      res.status(400).json({ error: "Envie ao menos uma mensagem." });
      return;
    }

    const routeSkill = resolveRouteSkill(pathname);

    // Priority Zero: Immediate Crisis Guardrail
    if (isCrisisMessage(lastUserMessage)) {
      res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-transform");
      res.setHeader("Connection", "keep-alive");
      res.flushHeaders?.();
      const crisisText =
        "Sinto muito que você esteja passando por um momento tão difícil agora. Você não precisa enfrentar isso sozinho(a).\n\n" +
        "- **CVV (Centro de Valorização da Vida):** ligue **188** ou acesse **cvv.org.br** (24h, gratuito e sigiloso)\n" +
        "- **SAMU (Emergência):** ligue **192**\n" +
        "- **CAPS / Rede SUS:** procure a unidade de saúde mais próxima\n\n" +
        "Por favor, fale com uma pessoa de confiança ou um desses canais agora.";
      res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: crisisText } }] })}\n\n`);
      res.write("data: [DONE]\n\n");
      res.end();
      return;
    }

    // Camada gratuita: só adultos e sem conteúdo sensível chegam ao modelo
    // (ver server/alegria-free-tier-guard.ts). O resto recebe o acervo verificado.
    const aiRoute = await decideAlegriaAiRoute({
      provider: ALEGRIA_AI.provider,
      tier: ALEGRIA_AI.tier,
      authorizationHeader: req.headers.authorization,
      accessConfig: alegriaAccessConfig,
      userTexts: messages.filter((m) => m.role === "user").map((m) => m.content),
    });
    if (aiRoute.mode === "verified") {
      const verified = buildVerifiedFallbackReply(lastUserMessage, pathname, "pagina");
      const verifiedText = [verified.empathyLead, verified.body].filter(Boolean).join("\n\n");
      res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-transform");
      res.setHeader("Connection", "keep-alive");
      res.setHeader("X-AlegrIA-Served-By", "acervo-verificado");
      res.flushHeaders?.();
      res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: verifiedText } }] })}\n\n`);
      res.write("data: [DONE]\n\n");
      res.end();
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({ error: describeMissingAiConfig(ALEGRIA_AI) });
      return;
    }

    try {
      const systemInstruction = buildStreamSystemPrompt(
        routeSkill,
        moduleContext ? aiRoute.prepare(moduleContext) : moduleContext,
        aiRoute.prepare(lastUserMessage),
        pathname,
        depth,
      );
      const contents = messages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: aiRoute.prepare(m.content) }],
      }));

      const stream = await generateStreamResilient(ai, {
        contents,
        systemInstruction,
      });

      res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-transform");
      res.setHeader("Connection", "keep-alive");
      res.flushHeaders?.();

      for await (const chunk of stream) {
        const text = chunk.text;
        if (text) {
          res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: text } }] })}\n\n`);
        }
      }
      res.write("data: [DONE]\n\n");
      res.end();
    } catch (err) {
      console.error("[/api/alegria/stream] Gemini stream error:", err);
      const { status, message, reason } = classifyGeminiError(err);
      if (!res.headersSent) {
        res.status(status).json({ error: message, reason });
      } else {
        res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: `\n\n${message}` } }] })}\n\n`);
        res.write("data: [DONE]\n\n");
        res.end();
      }
    }
  });

  // ─── PERMA+V Lead Capture & Admin Export API ───────────────────────────────
  const permaLeadSchema = z.object({
    leadId: z.string().trim().max(64).optional(),
    name: z.string().trim().min(2, "Informe seu nome completo.").max(120),
    email: z.string().trim().email("Informe um e-mail válido.").max(180),
    audience: z.enum(["pessoal", "escola", "empresa"]).optional().default("pessoal"),
    status: z.enum(["iniciado", "concluido"]).optional().default("iniciado"),
    overallScore: z.number().int().min(0).max(100).nullable().optional(),
    overallZone: z.enum(["atencao", "desenvolvimento", "forca"]).nullable().optional(),
    scores: z
      .object({
        P: z.number().int().min(0).max(100).nullable().optional(),
        E: z.number().int().min(0).max(100).nullable().optional(),
        R: z.number().int().min(0).max(100).nullable().optional(),
        M: z.number().int().min(0).max(100).nullable().optional(),
        A: z.number().int().min(0).max(100).nullable().optional(),
        V: z.number().int().min(0).max(100).nullable().optional(),
      })
      .optional(),
    topFocusPillar: z.string().trim().max(80).nullable().optional(),
    recommendedModule: z.string().trim().max(140).nullable().optional(),
    recommendedAxis: z.string().trim().max(140).nullable().optional(),
  });

  app.post("/api/leads/perma-v", async (req, res) => {
    const parsed = permaLeadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Dados inválidos para registro do teste.",
      });
      return;
    }

    try {
      const saved = await upsertPermaLead({
        leadId: parsed.data.leadId,
        name: parsed.data.name,
        email: parsed.data.email,
        audience: parsed.data.audience,
        status: parsed.data.status,
        overallScore: parsed.data.overallScore ?? null,
        overallZone: parsed.data.overallZone ?? null,
        scores: parsed.data.scores,
        topFocusPillar: parsed.data.topFocusPillar ?? null,
        recommendedModule: parsed.data.recommendedModule ?? null,
        recommendedAxis: parsed.data.recommendedAxis ?? null,
      });
      res.status(200).json({ ok: true, leadId: saved.id, status: saved.status });
    } catch (err) {
      console.error("[/api/leads/perma-v] save error:", err);
      res.status(500).json({ error: "Não foi possível registrar os dados no momento." });
    }
  });

  app.get("/api/admin/leads/status", (_req, res) => {
    res.json(getAdminAuthStatus());
  });

  app.post("/api/admin/leads/setup", (req, res) => {
    const schema = z.object({
      passcode: z.string().trim().min(8, "Use pelo menos 8 caracteres.").max(128),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || "Senha inválida." });
      return;
    }
    const result = setupInitialAdminPasscode(parsed.data.passcode);
    if (!result.ok) {
      res.status(409).json({ error: result.error });
      return;
    }
    res.json({ ok: true, token: issueAdminBearerToken() });
  });

  app.post("/api/admin/leads/auth", (req, res) => {
    const schema = z.object({ passcode: z.string().min(1).max(128) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success || !verifyAdminPasscode(parsed.data.passcode)) {
      res.status(401).json({ error: "Senha administrativa incorreta." });
      return;
    }
    res.json({ ok: true, token: issueAdminBearerToken() });
  });

  const requireAdminLeadsAuth: express.RequestHandler = (req, res, next) => {
    if (!verifyAdminBearerToken(req.headers.authorization)) {
      res.status(401).json({ error: "Autenticação administrativa necessária." });
      return;
    }
    next();
  };

  app.get("/api/admin/leads", requireAdminLeadsAuth, async (_req, res) => {
    const leads = await listPermaLeads();
    res.json({ leads });
  });

  app.get("/api/admin/leads/export.csv", requireAdminLeadsAuth, async (_req, res) => {
    const leads = await listPermaLeads();
    const csv = serializePermaLeadsToCsv(leads);
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="leads-teste-felicidade-perma-v.csv"',
    );
    res.setHeader("Cache-Control", "no-store");
    res.send(csv);
  });

  app.delete("/api/admin/leads/:id", requireAdminLeadsAuth, async (req, res) => {
    const id = typeof req.params.id === "string" ? req.params.id.trim() : "";
    if (!id || id.length > 64) {
      res.status(400).json({ error: "Identificador inválido." });
      return;
    }
    const deleted = await deletePermaLead(id);
    if (!deleted) {
      res.status(404).json({ error: "Lead não encontrado." });
      return;
    }
    res.json({ ok: true });
  });

  // ─── Central Unificada de Leads do Ecossistema (Parceiros da Educação, Escolas Piloto 2027, Institucional) ───
  app.post("/api/leads/ecosystem", async (req, res) => {
    try {
      const result = await createEcosystemLead(req.body);
      if (!result.ok || !result.lead) {
        res.status(400).json({ ok: false, error: result.error || "Dados inválidos." });
        return;
      }
      res.status(201).json({ ok: true, lead: result.lead });
    } catch (err) {
      console.error("[/api/leads/ecosystem] save error:", err);
      res.status(500).json({ ok: false, error: "Não foi possível salvar o contato agora." });
    }
  });

  app.get("/api/admin/ecosystem-leads", requireAdminLeadsAuth, async (req, res) => {
    const category =
      typeof req.query.category === "string"
        ? (req.query.category as EcosystemLeadCategory | "todos")
        : "todos";
    const stage =
      typeof req.query.stage === "string"
        ? (req.query.stage as EcosystemLeadStage | "todos")
        : "todos";
    const q = typeof req.query.q === "string" ? req.query.q : undefined;
    const leads = await listEcosystemLeads({ category, stage, q });
    res.json({ leads });
  });

  app.patch("/api/admin/ecosystem-leads/:id", requireAdminLeadsAuth, async (req, res) => {
    const id = typeof req.params.id === "string" ? req.params.id.trim() : "";
    if (!id || id.length > 64) {
      res.status(400).json({ error: "Identificador inválido." });
      return;
    }
    const patchSchema = z.object({
      stage: z.enum(["novo", "em_contato", "proposta", "parceiro_ativo"]).optional(),
      internalNotes: z.string().max(600).optional(),
    });
    const parsed = patchSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Dados de atualização inválidos." });
      return;
    }
    const result = await updateEcosystemLead(id, parsed.data);
    if (!result.ok || !result.lead) {
      res.status(404).json({ error: result.error || "Lead não encontrado." });
      return;
    }
    res.json({ ok: true, lead: result.lead });
  });

  app.delete("/api/admin/ecosystem-leads/:id", requireAdminLeadsAuth, async (req, res) => {
    const id = typeof req.params.id === "string" ? req.params.id.trim() : "";
    if (!id || id.length > 64) {
      res.status(400).json({ error: "Identificador inválido." });
      return;
    }
    const deleted = await deleteEcosystemLead(id);
    if (!deleted) {
      res.status(404).json({ error: "Lead não encontrado." });
      return;
    }
    res.json({ ok: true });
  });

  app.get("/api/admin/ecosystem-leads/export.csv", requireAdminLeadsAuth, async (req, res) => {
    const category =
      typeof req.query.category === "string"
        ? (req.query.category as EcosystemLeadCategory | "todos")
        : "todos";
    const stage =
      typeof req.query.stage === "string"
        ? (req.query.stage as EcosystemLeadStage | "todos")
        : "todos";
    const csv = await exportEcosystemLeadsCsv({ category, stage });
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="leads-ecossistema-parceiros-escolas.csv"',
    );
    res.setHeader("Cache-Control", "no-store");
    res.send(csv);
  });

  // ─── Ponte Família–Escola: Telemetria de Participação das Famílias ───
  app.post("/api/family/engagements", async (req, res) => {
    try {
      const result = await createFamilyEngagement(req.body);
      if (!result.ok || !result.record) {
        res.status(400).json({ ok: false, error: result.error || "Dados inválidos." });
        return;
      }
      res.status(201).json({ ok: true, record: result.record });
    } catch (err) {
      console.error("[/api/family/engagements] save error:", err);
      res.status(500).json({ ok: false, error: "Não foi possível registrar o engajamento familiar." });
    }
  });

  app.get("/api/admin/family-engagements", requireAdminLeadsAuth, async (_req, res) => {
    res.json({ engagements: await listFamilyEngagements() });
  });

  app.get("/api/admin/family-engagements/export.csv", requireAdminLeadsAuth, async (_req, res) => {
    const csv = exportFamilyEngagementsCsv(await listFamilyEngagements());
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="participacao-familias-ponte-escola.csv"',
    );
    res.setHeader("Cache-Control", "no-store");
    res.send(csv);
  });

  app.delete("/api/admin/family-engagements/:id", requireAdminLeadsAuth, async (req, res) => {
    const id = typeof req.params.id === "string" ? req.params.id.trim() : "";
    if (!id || id.length > 64) {
      res.status(400).json({ error: "Identificador inválido." });
      return;
    }
    const deleted = deleteFamilyEngagement(id);
    if (!deleted) {
      res.status(404).json({ error: "Registro familiar não encontrado." });
      return;
    }
    res.json({ ok: true });
  });

  const distDir = path.resolve(__dirname, "dist");
  const distIndexPath = path.join(distDir, "index.html");
  const hasDistBuild = fs.existsSync(distIndexPath);

  const isRunningUnderTsx = process.execArgv.some((arg) => arg.includes("tsx"));
  const isDevLifecycle = process.env.npm_lifecycle_event === "dev";
  const isStartLifecycle = process.env.npm_lifecycle_event === "start";
  const shouldUseViteDev =
    process.env.NODE_ENV !== "production" &&
    !isStartLifecycle &&
    (isDevLifecycle || isRunningUnderTsx || !hasDistBuild);

  const mountProductionStatic = () => {
    const setNoStoreHeaders = (res: express.Response) => {
      res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
      res.setHeader("Pragma", "no-cache");
      res.setHeader("Expires", "0");
    };

    app.use(
      express.static(distDir, {
        setHeaders(res, filePath) {
          const normalized = filePath.replace(/\\/g, "/");
          const base = path.basename(normalized);
          if (
            base === "index.html" ||
            base === "sw.js" ||
            base === "registerSW.js" ||
            base === "manifest.webmanifest" ||
            base === "version.txt" ||
            base.startsWith("workbox-")
          ) {
            setNoStoreHeaders(res);
          } else if (normalized.includes("/assets/")) {
            res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          }
        },
      }),
    );

    app.use((req, res, next) => {
      if (req.method !== "GET" || req.path.startsWith("/api/")) {
        next();
        return;
      }
      setNoStoreHeaders(res);
      res.sendFile(distIndexPath);
    });
  };

  if (shouldUseViteDev) {
    // HMR/WebSocket is disabled in the Cloud Run dev preview sandbox.
    // Serve a lightweight no-socket /@vite/client module preserving style
    // injection and HMR context stubs so Vite 8 never opens an unreachable WS.
    const viteNoWsClientShim = `
const sheetsMap = new Map();
const linkSheetsMap = new Map();
if ("document" in globalThis) {
  document.querySelectorAll("style[data-vite-dev-id]").forEach((el) => {
    sheetsMap.set(el.getAttribute("data-vite-dev-id"), el);
  });
  document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id]').forEach((el) => {
    linkSheetsMap.set(el.getAttribute("data-vite-dev-id"), el);
  });
}
let lastInsertedStyle;
export function updateStyle(id, content) {
  if (linkSheetsMap.has(id)) return;
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement("style");
    style.setAttribute("type", "text/css");
    style.setAttribute("data-vite-dev-id", id);
    style.textContent = content;
    if (!lastInsertedStyle) {
      document.head.appendChild(style);
      setTimeout(() => { lastInsertedStyle = undefined; }, 0);
    } else {
      lastInsertedStyle.insertAdjacentElement("afterend", style);
    }
    lastInsertedStyle = style;
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}
export function removeStyle(id) {
  if (linkSheetsMap.has(id)) {
    document.querySelectorAll(\`link[rel="stylesheet"][data-vite-dev-id="\${CSS.escape(id)}"]\`).forEach((el) => el.remove());
    linkSheetsMap.delete(id);
  }
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export function injectQuery(url, queryToInject) {
  if (url[0] !== "." && url[0] !== "/") return url;
  const pathname = url.replace(/[?#].*$/, "");
  const { search, hash } = new URL(url, "http://vite.dev");
  return \`\${pathname}?\${queryToInject}\${search ? "&" + search.slice(1) : ""}\${hash || ""}\`;
}
export class ErrorOverlay {}
`;

    app.get("/@vite/client", (_req, res) => {
      res.setHeader("Content-Type", "application/javascript; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache");
      res.send(viteNoWsClientShim);
    });

    let resolvedFrontendHandler: express.RequestHandler | null = null;
    const frontendReadyPromise: Promise<express.RequestHandler> = (async () => {
      try {
        const { createServer: createViteServer } = await import("vite");
        const vite = await createViteServer({
          server: { middlewareMode: true, hmr: false, ws: false, allowedHosts: true },
          appType: "spa",
        });
        resolvedFrontendHandler = (req, res, next) => {
          vite.middlewares(req, res, next);
        };
        return resolvedFrontendHandler;
      } catch (viteErr) {
        if (hasDistBuild) {
          console.warn("[Server] Vite unavailable, falling back to static dist/:", viteErr);
          const fallbackRouter = express.Router();
          fallbackRouter.use(express.static(distDir));
          fallbackRouter.use((req, res, next) => {
            if (req.method !== "GET" || req.path.startsWith("/api/")) {
              next();
              return;
            }
            res.sendFile(distIndexPath);
          });
          resolvedFrontendHandler = fallbackRouter;
          return resolvedFrontendHandler;
        }
        throw viteErr;
      }
    })();

    app.use((req, res, next) => {
      if (resolvedFrontendHandler) {
        resolvedFrontendHandler(req, res, next);
        return;
      }
      frontendReadyPromise
        .then((handler) => handler(req, res, next))
        .catch((err) => next(err));
    });
  } else {
    mountProductionStatic();
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Minha Felicidade server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
