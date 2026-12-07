/**
 * Backend da Base de Conhecimento, Governança Metodológica & Predição de Cenários
 *
 * Rotas montadas em `/api/knowledge-governance/*`:
 * - Autenticação exclusivamente server-side via `process.env.KNOWLEDGE_GOVERNANCE_PASSCODE`
 *   (com verificador fallback salted scrypt — zero senha em texto claro no código-fonte ou frontend);
 * - Token HMAC-SHA256 de curta duração (`Authorization: Bearer <token>`) mantido apenas em memória React;
 * - Rate limiting por IP na rota de autenticação;
 * - Exposição segura da Super Matriz 4 Níveis, Cenários Fictícios com k-Anonimato (k ≥ 5),
 *   Simulador de Predição ao Vivo, Bibliografia Científica Auditada e Exportação RAG (Markdown/JSON).
 */

import crypto from "node:crypto";
import express from "express";
import { z } from "zod";
import {
  APPLIED_PREDICTION_SCENARIOS,
  ASSESSMENT_PLUGIN_REGISTRY,
  BENCHMARK_METHODOLOGIES_9,
  CANONICAL_4_TIERS,
  SCIENTIFIC_BIBLIOGRAPHY_REGISTRY,
  SUPER_INTERSECTION_MATRIX,
  evaluateFederatedLearningEvent,
  getKnowledgeCorpusStats,
  runMatrixPredictionSimulation,
  serializeSuperMatrixToMarkdown,
} from "../../src/lib/knowledge/index.ts";

const SIGNING_SECRET =
  process.env.KNOWLEDGE_GOVERNANCE_TOKEN_SECRET?.trim() ||
  crypto.randomBytes(32).toString("hex");
const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // 8 horas

// Fallback salted scrypt verifier (usado somente quando KNOWLEDGE_GOVERNANCE_PASSCODE não está definido em env)
const FALLBACK_SCRYPT_SALT = "fpt_gov_matrix_2026_v1";
const FALLBACK_SCRYPT_HASH =
  "8f77dba2ef89aab39d3f173a2f480e99f5921d341b188e95afffd97d12705c45906640378b694d52c215943040cc9e8cd386a56b57d18c54c8658e08bcd6966b";

// Rate limit por IP para tentativas de login
const AUTH_WINDOW_MS = 10 * 60 * 1000;
const AUTH_MAX_ATTEMPTS = 25;
const authAttemptsByIp = new Map<string, { count: number; resetAt: number }>();

function checkAuthRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = authAttemptsByIp.get(ip);
  if (!entry || now > entry.resetAt) {
    authAttemptsByIp.set(ip, { count: 1, resetAt: now + AUTH_WINDOW_MS });
    return true;
  }
  if (entry.count >= AUTH_MAX_ATTEMPTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function verifyGovernancePasscode(candidate: string): boolean {
  const clean = candidate.trim();
  if (!clean) return false;

  const envPass = process.env.KNOWLEDGE_GOVERNANCE_PASSCODE?.trim();
  if (envPass && envPass.length > 0) {
    const hashA = crypto.createHash("sha256").update(clean, "utf8").digest();
    const hashB = crypto.createHash("sha256").update(envPass, "utf8").digest();
    return crypto.timingSafeEqual(hashA, hashB);
  }

  const derived = crypto.scryptSync(clean, FALLBACK_SCRYPT_SALT, 64);
  const expected = Buffer.from(FALLBACK_SCRYPT_HASH, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function issueGovernanceBearerToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      scope: "knowledge-governance-studio",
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

function verifyGovernanceBearerToken(authHeader: string | undefined): boolean {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false;
  const token = authHeader.slice("Bearer ".length).trim();
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  const expectedSig = crypto
    .createHmac("sha256", SIGNING_SECRET)
    .update(payloadB64)
    .digest("base64url");
  const a = Buffer.from(sigB64, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  try {
    const decoded = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8"),
    ) as { scope?: string; exp?: number };
    return (
      decoded.scope === "knowledge-governance-studio" &&
      typeof decoded.exp === "number" &&
      decoded.exp > Date.now()
    );
  } catch {
    return false;
  }
}

const simulationSchema = z.object({
  indicatorId: z.string().trim().min(2).max(64),
  rawPrimaryValue: z.coerce.number().min(0).max(25),
  rawSecondaryValue: z.coerce.number().min(1).max(5).optional(),
  cohortSize: z.coerce.number().int().min(1).max(100000).default(24),
  participantProfile: z
    .enum(["estudante", "educador", "trabalhador", "lider_rh_sst", "cidadao_gestor"])
    .default("trabalhador"),
  participantAge: z.coerce.number().int().min(10).max(99).optional(),
  sector: z.enum(["ensino", "servicos_empresas"]).optional(),
  activeEntitlements: z
    .array(z.enum(["APP-01", "APP-02", "APP-03"]))
    .min(1)
    .max(3)
    .default(["APP-01", "APP-02"]),
});

const federatedEventSchema = z.object({
  eventId: z.string().trim().min(2).max(64).default("evt_preview"),
  activityType: z
    .enum(["perma_lab", "interactive_article", "ted_talk", "micro_practice", "diagnostic_form"])
    .default("perma_lab"),
  activityTitlePtBr: z.string().trim().min(2).max(140).default("Protocolo PERMA Lab"),
  participantProfile: z
    .enum(["estudante", "educador", "trabalhador", "lider_rh_sst", "cidadao_gestor"])
    .default("educador"),
  activeEntitlements: z
    .array(z.enum(["APP-01", "APP-02", "APP-03"]))
    .min(1)
    .max(3)
    .default(["APP-01", "APP-02", "APP-03"]),
  canonicalIndicatorId: z.string().trim().min(2).max(64).default("perma_v"),
  resultingTier: z.enum(["fraco", "medio", "bom", "muito_bom"]).default("medio"),
});

export function createKnowledgeGovernanceRouter(): express.Router {
  const router = express.Router();

  router.post("/auth", (req, res) => {
    const ip =
      (typeof req.headers["x-forwarded-for"] === "string"
        ? req.headers["x-forwarded-for"].split(",")[0]?.trim()
        : undefined) ||
      req.ip ||
      "unknown";

    if (!checkAuthRateLimit(ip)) {
      res.status(429).json({
        ok: false,
        error: "Muitas tentativas de acesso. Aguarde alguns minutos e tente novamente.",
      });
      return;
    }

    const parsed = z.object({ passcode: z.string().min(1).max(128) }).safeParse(req.body);
    if (!parsed.success || !verifyGovernancePasscode(parsed.data.passcode)) {
      res.status(401).json({
        ok: false,
        error: "Senha de governança incorreta. Verifique com a equipe responsável.",
      });
      return;
    }

    res.setHeader("Cache-Control", "no-store");
    res.json({
      ok: true,
      token: issueGovernanceBearerToken(),
      expiresInMs: TOKEN_TTL_MS,
    });
  });

  const requireAuth: express.RequestHandler = (req, res, next) => {
    if (!verifyGovernanceBearerToken(req.headers.authorization)) {
      res.status(401).json({
        ok: false,
        error: "Acesso restrito. Autentique-se com a senha de governança.",
      });
      return;
    }
    res.setHeader("Cache-Control", "no-store");
    next();
  };

  router.get("/overview", requireAuth, (_req, res) => {
    res.json({
      ok: true,
      corpusStats: getKnowledgeCorpusStats(),
      tiers: CANONICAL_4_TIERS,
      plugins: ASSESSMENT_PLUGIN_REGISTRY,
      methodologies: BENCHMARK_METHODOLOGIES_9,
      matrixCount: SUPER_INTERSECTION_MATRIX.length,
      scenariosCount: APPLIED_PREDICTION_SCENARIOS.length,
      bibliographyCount: SCIENTIFIC_BIBLIOGRAPHY_REGISTRY.length,
    });
  });

  router.get("/matrix", requireAuth, (req, res) => {
    const instrument = typeof req.query.instrument === "string" ? req.query.instrument.trim() : "all";
    const items =
      instrument && instrument !== "all"
        ? SUPER_INTERSECTION_MATRIX.filter((node) => node.instrumentId === instrument)
        : SUPER_INTERSECTION_MATRIX;
    res.json({
      ok: true,
      total: items.length,
      items,
    });
  });

  router.get("/scenarios", requireAuth, (_req, res) => {
    res.json({
      ok: true,
      total: APPLIED_PREDICTION_SCENARIOS.length,
      scenarios: APPLIED_PREDICTION_SCENARIOS,
    });
  });

  router.get("/bibliography", requireAuth, (_req, res) => {
    res.json({
      ok: true,
      total: SCIENTIFIC_BIBLIOGRAPHY_REGISTRY.length,
      references: SCIENTIFIC_BIBLIOGRAPHY_REGISTRY,
    });
  });

  router.post("/simulate", requireAuth, (req, res) => {
    const parsed = simulationSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Parâmetros de simulação inválidos.",
      });
      return;
    }
    const result = runMatrixPredictionSimulation(parsed.data);
    res.json({ ok: true, simulation: result });
  });

  router.post("/federated-preview", requireAuth, (req, res) => {
    const parsed = federatedEventSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: "Parâmetros do evento federado inválidos.",
      });
      return;
    }
    const routing = evaluateFederatedLearningEvent(parsed.data);
    res.json({ ok: true, routing });
  });

  router.get("/export/markdown", requireAuth, (_req, res) => {
    const md = serializeSuperMatrixToMarkdown();
    res.setHeader("Content-Type", "text/markdown; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="RAG_Super_Matriz_Interseccao_NR1_Bem_Estar.md"',
    );
    res.send(md);
  });

  router.get("/export/json", requireAuth, (_req, res) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="RAG_Super_Matriz_Interseccao_NR1_Bem_Estar.json"',
    );
    res.json({
      version: "4.0",
      generatedAt: new Date().toISOString(),
      tiers: CANONICAL_4_TIERS,
      plugins: ASSESSMENT_PLUGIN_REGISTRY,
      methodologies: BENCHMARK_METHODOLOGIES_9,
      matrix: SUPER_INTERSECTION_MATRIX,
      scenarios: APPLIED_PREDICTION_SCENARIOS,
      bibliography: SCIENTIFIC_BIBLIOGRAPHY_REGISTRY,
    });
  });

  return router;
}
