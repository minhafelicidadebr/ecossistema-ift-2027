import express from "express";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import { z } from "zod";
import {
  BRASILIA_RAS,
  BRASILIA_SECTORS,
  getRaById,
  getSectorById,
} from "../../src/lib/brasilia/brasiliaData.ts";
import { getPersonaKnowledgeBlueprint } from "../../src/lib/brasilia/brasiliaKnowledgeEngine.ts";

const TEXT_MODEL = "gemini-4-hydrogen";
const TEXT_FALLBACK_MODEL = "gemini-3.1-flash-lite";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 30;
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

function createGeminiClient(): GoogleGenAI | null {
  const rawKey = process.env.GEMINI_API_KEY?.trim();
  const apiKey = rawKey ? rawKey.replace(/^["']|["']$/g, "").trim() : "";
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function parseJsonSafe<T>(rawText: string): T | null {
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

const VALID_SECTOR_IDS = BRASILIA_SECTORS.map((s) => s.id) as [
  (typeof BRASILIA_SECTORS)[number]["id"],
  ...(typeof BRASILIA_SECTORS)[number]["id"][],
];

const neuromarketingCopySchema = z.object({
  sectorId: z.enum(VALID_SECTOR_IDS),
  ageTrack: z.enum(["jovem", "adulto"]).optional().default("adulto"),
  raId: z.string().trim().min(2).max(60),
  organizationName: z.string().trim().max(140).optional().default(""),
  audienceGoal: z.string().trim().max(320).optional().default(""),
  channel: z
    .enum(["landing", "whatsapp-convite", "oficio-executivo", "campanha-interna"])
    .default("landing"),
});

const brasiliaLeadSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo.").max(120),
  email: z.string().trim().email("Informe um e-mail válido.").max(180),
  whatsapp: z.string().trim().max(32).optional().default(""),
  organization: z.string().trim().max(140).optional().default(""),
  sectorId: z.enum(VALID_SECTOR_IDS),
  raId: z.string().trim().min(2).max(60),
  interestType: z
    .enum(["triagem", "guia-90-dias", "parceiro-marketplace", "adesao-institucional"])
    .default("triagem"),
});

function appendBrasiliaLeadRecord(record: Record<string, unknown>): void {
  try {
    const dataDir = path.resolve(process.cwd(), ".data");
    fs.mkdirSync(dataDir, { recursive: true });
    const filePath = path.join(dataDir, "brasilia-leads.jsonl");
    fs.appendFileSync(filePath, `${JSON.stringify(record)}\n`, "utf8");
  } catch (err) {
    console.warn("[/api/brasilia/leads] Non-fatal disk persistence warning:", err);
  }
}

export function createBrasiliaRouter(): express.Router {
  const router = express.Router();

  // 1. Skill IA de Neuromarketing & Copywriting Ético de Alta Conversão (Por Setor × RA × Canal)
  router.post("/neuromarketing-copy", async (req, res) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    if (!checkRateLimit(ip)) {
      res.status(429).json({
        error: "Muitas gerações de narrativa seguidas. Aguarde alguns minutos e tente novamente.",
      });
      return;
    }

    const parsed = neuromarketingCopySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Parâmetros inválidos para a Skill de Neuromarketing & Copywriting.",
      });
      return;
    }

    const { sectorId, ageTrack, raId, organizationName, audienceGoal, channel } = parsed.data;
    const raExists = BRASILIA_RAS.some((r) => r.id === raId);
    if (!raExists) {
      res.status(400).json({ error: "Região Administrativa de Brasília-DF inválida." });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: "Motor Gemini não configurado (GEMINI_API_KEY ausente em Settings > Secrets).",
      });
      return;
    }

    const sector = getSectorById(sectorId);
    const ra = getRaById(raId);
    const blueprint = getPersonaKnowledgeBlueprint(sectorId, ageTrack, raId);

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        heroHeadline: { type: Type.STRING },
        heroSubheadline: { type: Type.STRING },
        costOfInactionHook: { type: Type.STRING },
        primaryCtaLabel: { type: Type.STRING },
        sectionPitchSummary: { type: Type.STRING },
        campaignMessageReady: { type: Type.STRING },
      },
      required: [
        "heroHeadline",
        "heroSubheadline",
        "costOfInactionHook",
        "primaryCtaLabel",
        "sectionPitchSummary",
        "campaignMessageReady",
      ],
    };

    const channelInstructions: Record<typeof channel, string> = {
      landing:
        "Foco em conversão na própria Landing Page (headline de impacto com clareza imediata, prova social e CTA orientado a resultado concreto).",
      "whatsapp-convite":
        "Foco em mensagem pronta para grupos de WhatsApp da comunidade, família, escola ou equipe (tom próximo, escaneável, 3 parágrafos curtos com convite claro).",
      "oficio-executivo":
        "Foco em texto executivo de alta credibilidade para encaminhamento a diretores, secretários, CEOs ou lideranças.",
      "campanha-interna":
        "Foco em texto pronto para intranet, mural ou comunicado interno convidando pessoas a aderirem em menos de 4 minutos.",
    };

    const forbiddenLine =
      blueprint.forbiddenTerms.length > 0
        ? `TERMOS ESTRITAMENTE PROIBIDOS PARA ESTE PÚBLICO (ZERO VAZAMENTO): ${blueprint.forbiddenTerms.join(", ")}. Jamais mencione nenhum desses termos ou siglas!`
        : "Use apenas termos pertinentes a este público.";

    const prompt = `Você é a Skill Especialista de Neuromarketing Ético, Neuroaprendizagem & Copywriting de Alta Conversão do Portal Cidade Feliz · Brasília-DF (Instituto Felicidade para Todos).

CONTEXTO EXATO DA PERSONA (${blueprint.personaKey}):
- Persona ativa: ${blueprint.personaShortLabel} (${blueprint.personaBadgeLabel})
- Setor: ${sector.label} (${sector.audienceTag})
- Região Administrativa (RA): ${ra.name} (${ra.romanCode} — ${ra.territorialFocus})
- Organização / Comunidade informada: ${organizationName || (blueprint.isCitizen ? `Moradores e famílias em ${ra.name}` : `Instituição em ${ra.name}`)}
- Objetivo / Dor específica relatada: ${audienceGoal || sector.primaryPainVerified}
- Canal de conversão desejado: ${channel} — ${channelInstructions[channel]}
- Ferramentas e cursos primários deste público: ${blueprint.educarHighlights.map((h) => h.title).join("; ")}
- ${forbiddenLine}

REGRAS ESTRITAS DE NEUROMARKETING ÉTICO + KM-ENGINE 2.0 + PAA v4.0:
1. Aplique: Clareza instantânea, empatia, Equação de Valor (Resultado concreto × Prova real ÷ 3–10 min), e neuroaprendizagem explicando de forma humana "por que começar agora faz diferença".
2. Se o público for Cidadão (Jovem ou Adulto), fale diretamente sobre a vida, emoções, psicologia positiva, suas 24 forças pessoais e o curso primário adequado à faixa etária (NÃO escreva como se o cidadão fosse um gestor público da RA; mencione ${ra.name} apenas como contexto acolhedor de comunidade/parques/pesquisa local).
3. PROIBIDO inventar índices numéricos da RA, falsas urgências ("restam 3 vagas"), clichês de autoajuda ou jargões vazios.
4. Responda em português do Brasil impecável, empático e persuasivo:
   - heroHeadline: máx. 15 palavras.
   - heroSubheadline: máx. 32 palavras.
   - costOfInactionHook: máx. 26 palavras, concreto e ético.
   - primaryCtaLabel: máx. 6 palavras, verbo de ação + resultado real.
   - sectionPitchSummary: máx. 45 palavras resumindo como Mensurar, Educar, Transformar e Evoluir ajudam essa pessoa.
   - campaignMessageReady: texto pronto para copiar e enviar no canal "${channel}" (entre 60 e 140 palavras).`;

    try {
      let rawText = "";
      let usedModel = TEXT_MODEL;
      try {
        const result = await ai.models.generateContent({
          model: TEXT_MODEL,
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            abortSignal: AbortSignal.timeout(22000),
          },
        });
        rawText = result.text ?? "";
      } catch {
        usedModel = TEXT_FALLBACK_MODEL;
        const fallbackRes = await ai.models.generateContent({
          model: TEXT_FALLBACK_MODEL,
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema,
            abortSignal: AbortSignal.timeout(22000),
          },
        });
        rawText = fallbackRes.text ?? "";
      }

      const generated = parseJsonSafe<{
        heroHeadline?: string;
        heroSubheadline?: string;
        costOfInactionHook?: string;
        primaryCtaLabel?: string;
        sectionPitchSummary?: string;
        campaignMessageReady?: string;
      }>(rawText);

      if (!generated?.heroHeadline || !generated?.campaignMessageReady) {
        res.status(502).json({
          error: "Não foi possível estruturar a narrativa agora. Tente novamente em instantes.",
        });
        return;
      }

      res.json({
        ok: true,
        model: usedModel,
        narrative: {
          channel,
          organizationName: organizationName || `${sector.shortLabel} · ${ra.name}`,
          heroHeadline: generated.heroHeadline.trim().slice(0, 180),
          heroSubheadline: String(generated.heroSubheadline || "").trim().slice(0, 320),
          costOfInactionHook: String(generated.costOfInactionHook || "").trim().slice(0, 260),
          primaryCtaLabel: String(generated.primaryCtaLabel || "Começar Diagnóstico Agora")
            .trim()
            .slice(0, 64),
          sectionPitchSummary: String(generated.sectionPitchSummary || "").trim().slice(0, 420),
          campaignMessageReady: generated.campaignMessageReady.trim().slice(0, 1400),
          generatedByModel: usedModel,
        },
      });
    } catch (err) {
      console.error("[/api/brasilia/neuromarketing-copy] error:", err);
      res.status(502).json({
        error: "Não foi possível gerar a narrativa personalizada no momento. Tente novamente.",
      });
    }
  });

  // 2. Registro de Triagem & Adesão de Parceiros Brasília-DF (público + complemento ao Firestore)
  router.post("/leads", (req, res) => {
    const parsed = brasiliaLeadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Dados inválidos para registro em Brasília-DF.",
      });
      return;
    }

    const ra = BRASILIA_RAS.find((r) => r.id === parsed.data.raId);
    if (!ra) {
      res.status(400).json({ error: "Selecione uma Região Administrativa válida de Brasília-DF." });
      return;
    }

    const leadId = `bsb_${Date.now().toString(36)}_${crypto.randomBytes(4).toString("hex")}`;
    const record = {
      leadId,
      ...parsed.data,
      raName: ra.name,
      raRomanCode: ra.romanCode,
      createdAtIso: new Date().toISOString(),
    };

    appendBrasiliaLeadRecord(record);

    res.status(200).json({
      ok: true,
      leadId,
      raName: ra.name,
      sectorId: parsed.data.sectorId,
    });
  });

  return router;
}
