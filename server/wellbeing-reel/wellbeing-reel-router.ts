import express from "express";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { GoogleGenAI } from "@google/genai";
import {
  WELLBEING_REEL_SCENES,
  type WellbeingReelSceneId,
} from "../../src/lib/wellbeing-science/wellbeingReelStoryboard.ts";
import {
  getCinemaDeck,
  MODULE_CINEMA_DECKS,
} from "../../src/lib/wellbeing-science/moduleCinemaStoryboards.ts";
import { PROVINHA_POPOUT_VOICE_SCRIPT_PT_BR } from "../../src/lib/provinha-da-alegria/provinhaAlegria2Engine.ts";
import { getHeroSolarSlideById } from "../../src/lib/warm-prism-home/heroShowcaseData.ts";
import { getEducatorWelcomeSceneById } from "../../src/lib/estudio-educador/educatorWelcomeStoryboard.ts";
import { getDriverWelcomeScene } from "../../src/nr1/data/driverWelcomeReelsData.ts";
import { getCourseModuleWelcomeScene } from "../../src/curso/data/moduleWelcomeReelsData.ts";

const TTS_PRIMARY_MODEL = "gemini-3.8-flash-lite-tts";
const TTS_FALLBACK_MODEL = "gemini-3.8-flash-tts";
const CACHE_DIR = path.join(os.tmpdir(), "wellbeing-reel-audio");

/** Assinatura vocal vencedora da página Ciência do Bem-Estar (alegre, convidativa, ritmo fluente) */
const UNIFIED_UPBEAT_STYLE_PT_BR =
  "Warm, engaging, upbeat Brazilian Portuguese presenter with energetic, welcoming, participatory and motivating cadence, bright natural smile in the voice, crisp articulation, lively pace, never slow or monotone";

try {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
} catch {
  // Ignore if filesystem is read-only; memory cache still works
}

/** Module-scope dedicated v1beta client required by @google/genai >= 3.x for TTS speechConfig/speechMetadata */
function getTtsClient(): GoogleGenAI | null {
  const rawKey = process.env.GEMINI_API_KEY?.trim();
  const apiKey = rawKey ? rawKey.replace(/^["']|["']$/g, "").trim() : "";
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    apiVersion: "v1beta",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

let cachedTtsClient: GoogleGenAI | null | undefined;
function resolveTtsClient(): GoogleGenAI | null {
  if (cachedTtsClient === undefined) {
    cachedTtsClient = getTtsClient();
  }
  return cachedTtsClient;
}

/** Persistent memory + disk WAV cache keyed by cacheKey */
const sceneWavCache = new Map<string, Buffer>();
const inFlightSyntheses = new Map<string, Promise<Buffer | null>>();

/**
 * Cooldown por modelo quando o Free Tier atingir o limite diário (429 RESOURCE_EXHAUSTED),
 * evitando tempestades de retentativas e erros 429/503 repetidos no console.
 */
const modelQuotaCooldownUntil = new Map<string, number>();

/** Serialized synthesis queue prevents bursting concurrent requests into Gemini TTS RPM limits */
let synthesisQueueTail: Promise<void> = Promise.resolve();

function getDiskCachePath(cacheKey: string): string {
  const safeName = cacheKey.replace(/[^a-zA-Z0-9_-]/g, "__");
  return path.join(CACHE_DIR, `${safeName}.wav`);
}

function readCachedWav(cacheKey: string): Buffer | null {
  const mem = sceneWavCache.get(cacheKey);
  if (mem) return mem;

  try {
    const filePath = getDiskCachePath(cacheKey);
    if (fs.existsSync(filePath)) {
      const buf = fs.readFileSync(filePath);
      if (buf.length > 1024) {
        sceneWavCache.set(cacheKey, buf);
        return buf;
      }
    }
  } catch {
    // Ignore disk read failure
  }
  return null;
}

function writeCachedWav(cacheKey: string, wavBuffer: Buffer): void {
  sceneWavCache.set(cacheKey, wavBuffer);
  try {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(getDiskCachePath(cacheKey), wavBuffer);
  } catch {
    // Ignore disk write failure on ephemeral environments
  }
}

function normalizeTextForTts(rawText: string): string {
  return rawText
    .replace(/\.{3,}/g, ", ")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

function isQuotaExhaustedError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED") || msg.includes("Quota");
}

function isDailyQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return msg.includes("PerDay") || msg.includes("per day") || msg.includes("free_tier_requests");
}

function isModelInCooldown(model: string): boolean {
  const until = modelQuotaCooldownUntil.get(model);
  if (!until) return false;
  if (Date.now() >= until) {
    modelQuotaCooldownUntil.delete(model);
    return false;
  }
  return true;
}

type CanonicalTtsVoice = "Kore" | "Aoede" | "Leda" | "Zephyr" | "Puck";

interface SynthesizeOptions {
  cacheKey: string;
  text: string;
  voiceName: CanonicalTtsVoice;
  styleDirection: string;
}

async function callGeminiTtsOnce(
  ttsAi: GoogleGenAI,
  model: string,
  text: string,
  voiceName: CanonicalTtsVoice,
  styleDirection: string,
): Promise<Buffer> {
  const requestPayload = {
    model,
    contents: [
      {
        role: "user",
        parts: [
          {
            text,
            speechMetadata: {
              style: styleDirection,
            },
          },
        ],
      },
    ],
    config: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
      abortSignal: AbortSignal.timeout(25000),
    },
  };

  const response = await ttsAi.models.generateContent(requestPayload as never);
  const audioPart = response.candidates?.[0]?.content?.parts?.find(
    (part) => part.inlineData?.data,
  );
  const base64Audio = audioPart?.inlineData?.data;
  if (!base64Audio) {
    throw new Error("O sintetizador de voz não retornou áudio WAV.");
  }
  return Buffer.from(base64Audio, "base64");
}

function enqueueSynthesis<T>(task: () => Promise<T>): Promise<T> {
  const result = synthesisQueueTail.then(async () => {
    const output = await task();
    await new Promise((r) => setTimeout(r, 320));
    return output;
  });
  synthesisQueueTail = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

/**
 * Tenta sintetizar ou servir WAV em cache.
 * Retorna `null` de forma limpa (sem lançar 429/503 ruidoso) quando os modelos TTS
 * estiverem em cooldown de cota, permitindo que o cliente ative a voz PT-BR natural sem erro.
 */
async function synthesizeCachedWavOrNull({
  cacheKey,
  text,
  voiceName,
  styleDirection,
}: SynthesizeOptions): Promise<Buffer | null> {
  const cached = readCachedWav(cacheKey);
  if (cached) return cached;

  const existing = inFlightSyntheses.get(cacheKey);
  if (existing) return existing;

  const ttsAi = resolveTtsClient();
  if (!ttsAi) return null;

  const cleanText = normalizeTextForTts(text);
  const candidateModels = [TTS_PRIMARY_MODEL, TTS_FALLBACK_MODEL].filter(
    (m) => !isModelInCooldown(m),
  );
  if (candidateModels.length === 0) {
    return null;
  }

  const synthesisPromise = enqueueSynthesis(async (): Promise<Buffer | null> => {
    const againCached = readCachedWav(cacheKey);
    if (againCached) return againCached;

    for (const model of candidateModels) {
      if (isModelInCooldown(model)) continue;

      try {
        const wavBuffer = await callGeminiTtsOnce(
          ttsAi,
          model,
          cleanText,
          voiceName,
          styleDirection,
        );
        writeCachedWav(cacheKey, wavBuffer);
        return wavBuffer;
      } catch (err) {
        if (isQuotaExhaustedError(err)) {
          // Cooldown longo para limite diário (30 min), curto para RPM (45s)
          const cooldownMs = isDailyQuotaError(err) ? 30 * 60 * 1000 : 45 * 1000;
          modelQuotaCooldownUntil.set(model, Date.now() + cooldownMs);
          continue;
        }
        // Erro transitório em um modelo — tenta o próximo modelo disponível
        continue;
      }
    }

    return null;
  });

  inFlightSyntheses.set(cacheKey, synthesisPromise);
  try {
    return await synthesisPromise;
  } finally {
    inFlightSyntheses.delete(cacheKey);
  }
}

function sendWavOrCleanFallback(res: express.Response, wavBuffer: Buffer | null): void {
  if (wavBuffer) {
    res.setHeader("Content-Type", "audio/wav");
    res.setHeader("Content-Length", String(wavBuffer.length));
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.send(wavBuffer);
    return;
  }

  // Resposta 200 OK limpa para que o player ative voz PT-BR natural sincronizada sem erro HTTP 429/503
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    ok: true,
    fallbackSpeech: true,
    reason: "tts_quota_cooldown",
  });
}

function getDeckSceneCacheKey(deckId: string, sceneId: string): string {
  // Versão v2 para os vídeos de /escolas garante renovação do tom vocal envolvente (Kore)
  if (deckId === "escolas-crise-virada" || deckId === "escolas-piloto-convite") {
    return `${deckId}-v2:${sceneId}`;
  }
  return `${deckId}:${sceneId}`;
}

export function createWellbeingReelRouter(): express.Router {
  const router = express.Router();

  // Existing v1 Wellbeing Science Crisis-to-Science Reel endpoints (preserved 100% compatible)
  router.get("/storyboard", (_req, res) => {
    res.json({
      ok: true,
      scenes: WELLBEING_REEL_SCENES.map((s) => ({
        id: s.id,
        sceneNumber: s.sceneNumber,
        title: s.title,
        durationSec: s.durationSec,
        cachedAudio: Boolean(readCachedWav(`wellbeing-main:${s.id}`)),
      })),
    });
  });

  router.get("/scene-audio/:sceneId", async (req, res) => {
    const sceneId = req.params.sceneId as WellbeingReelSceneId;
    const scene = WELLBEING_REEL_SCENES.find((s) => s.id === sceneId);
    if (!scene) {
      res.status(404).json({ error: "Cena inválida." });
      return;
    }

    const wavBuffer = await synthesizeCachedWavOrNull({
      cacheKey: `wellbeing-main:${sceneId}`,
      text: scene.narrationPtBr,
      voiceName: "Kore",
      styleDirection: UNIFIED_UPBEAT_STYLE_PT_BR,
    });
    sendWavOrCleanFallback(res, wavBuffer);
  });

  // Novo endpoint de acessibilidade vocal IA PT-BR para o Pop-out Provinha da Alegria 2.0
  router.get("/provinha-intro-audio", async (_req, res) => {
    const wavBuffer = await synthesizeCachedWavOrNull({
      cacheKey: "provinha-popout-v1:intro",
      text: PROVINHA_POPOUT_VOICE_SCRIPT_PT_BR,
      voiceName: "Kore",
      styleDirection: UNIFIED_UPBEAT_STYLE_PT_BR,
    });
    sendWavOrCleanFallback(res, wavBuffer);
  });

  // Voz feminina humanizada de estúdio (Kore) para o vídeo de boas-vindas do Estúdio Criativo IA do Educador
  router.get("/educator-welcome-audio/:sceneId", async (req, res) => {
    const scene = getEducatorWelcomeSceneById(req.params.sceneId);
    if (!scene) {
      res.status(404).json({ error: "Cena de boas-vindas inválida." });
      return;
    }

    const wavBuffer = await synthesizeCachedWavOrNull({
      cacheKey: `educator-welcome-v1:${scene.id}:Kore`,
      text: scene.narrationPtBr,
      voiceName: "Kore",
      styleDirection: UNIFIED_UPBEAT_STYLE_PT_BR,
    });
    sendWavOrCleanFallback(res, wavBuffer);
  });

  // Voz neural humanizada de estúdio (Kore) para o vídeo-slider de boas-vindas dos 16 Drivers NR-1 / Playbook 2.0
  router.get("/driver-welcome-audio/:slug/:sceneId", async (req, res) => {
    const resolved = getDriverWelcomeScene(req.params.slug, req.params.sceneId);
    if (!resolved) {
      res.status(404).json({ error: "Cena de apresentação do driver não encontrada." });
      return;
    }

    const { reel, scene } = resolved;
    const wavBuffer = await synthesizeCachedWavOrNull({
      cacheKey: `driver-welcome-v1:${reel.slug}:${scene.id}:Kore`,
      text: scene.narrationPtBr,
      voiceName: "Kore",
      styleDirection: UNIFIED_UPBEAT_STYLE_PT_BR,
    });
    sendWavOrCleanFallback(res, wavBuffer);
  });

  // Voz neural humanizada de estúdio (Kore) para o vídeo-slider de boas-vindas dos Módulos das Formações (m1-1 a m7-5)
  router.get("/course-module-audio/:moduleId/:sceneId", async (req, res) => {
    const resolved = getCourseModuleWelcomeScene(req.params.moduleId, req.params.sceneId);
    if (!resolved) {
      res.status(404).json({ error: "Cena de apresentação do módulo não encontrada." });
      return;
    }

    const { reel, scene } = resolved;
    const wavBuffer = await synthesizeCachedWavOrNull({
      cacheKey: `course-module-v1:${reel.moduleId}:${scene.id}:Kore`,
      text: scene.narrationPtBr,
      voiceName: "Kore",
      styleDirection: UNIFIED_UPBEAT_STYLE_PT_BR,
    });
    sendWavOrCleanFallback(res, wavBuffer);
  });

  // Cinema Video-Slide da 1ª seção da Home (7 capítulos com variação vocal humanizada Kore/Aoede/Leda/Zephyr)
  router.get("/home-slide-audio/:slideId", async (req, res) => {
    const slide = getHeroSolarSlideById(req.params.slideId);
    if (!slide) {
      res.status(404).json({ error: "Capítulo de vídeo inválido." });
      return;
    }

    let wavBuffer = await synthesizeCachedWavOrNull({
      cacheKey: `home-cinema-v2:${slide.id}:${slide.voiceName}`,
      text: slide.scriptNarration,
      voiceName: slide.voiceName,
      styleDirection: slide.voiceStyleDirection,
    });

    // Se uma voz secundária falhar transitoriamente, garante entrega com a voz vencedora Kore
    if (!wavBuffer && slide.voiceName !== "Kore") {
      wavBuffer = await synthesizeCachedWavOrNull({
        cacheKey: `home-cinema-v2:${slide.id}:Kore`,
        text: slide.scriptNarration,
        voiceName: "Kore",
        styleDirection: UNIFIED_UPBEAT_STYLE_PT_BR,
      });
    }

    sendWavOrCleanFallback(res, wavBuffer);
  });

  // v2 Multi-Deck Module Cinema Reel endpoints (mod1-trailer, mod1-welcome, escolas-*, etc.)
  router.get("/decks", (_req, res) => {
    res.json({
      ok: true,
      decks: Object.values(MODULE_CINEMA_DECKS).map((d) => ({
        id: d.id,
        title: d.footerTitle,
        durationLabel: d.durationLabel,
        sceneCount: d.scenes.length,
        cachedCount: d.scenes.filter((s) =>
          Boolean(readCachedWav(getDeckSceneCacheKey(d.id, s.id))),
        ).length,
      })),
    });
  });

  router.get("/decks/:deckId", (req, res) => {
    const deck = getCinemaDeck(req.params.deckId);
    if (!deck) {
      res.status(404).json({ error: "Deck de vídeo não encontrado." });
      return;
    }

    res.json({
      ok: true,
      deck: {
        id: deck.id,
        title: deck.footerTitle,
        durationLabel: deck.durationLabel,
        voiceName: deck.voiceName,
        scenes: deck.scenes.map((s) => ({
          id: s.id,
          sceneNumber: s.sceneNumber,
          shortLabel: s.shortLabel,
          title: s.title,
          durationSec: s.durationSec,
          cachedAudio: Boolean(readCachedWav(getDeckSceneCacheKey(deck.id, s.id))),
        })),
      },
    });
  });

  router.get("/decks/:deckId/scene-audio/:sceneId", async (req, res) => {
    const deck = getCinemaDeck(req.params.deckId);
    if (!deck) {
      res.status(404).json({ error: "Deck de vídeo não encontrado." });
      return;
    }

    const scene = deck.scenes.find((s) => s.id === req.params.sceneId);
    if (!scene) {
      res.status(404).json({ error: "Cena inválida para este vídeo." });
      return;
    }

    const wavBuffer = await synthesizeCachedWavOrNull({
      cacheKey: getDeckSceneCacheKey(deck.id, scene.id),
      text: scene.narrationPtBr,
      voiceName: deck.voiceName,
      styleDirection: deck.ttsStyleDirection,
    });
    sendWavOrCleanFallback(res, wavBuffer);
  });

  return router;
}
