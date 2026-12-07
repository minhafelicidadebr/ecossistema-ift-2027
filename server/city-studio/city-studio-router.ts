import express from "express";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import { z } from "zod";
import { getAllEducatorModules } from "../../src/lib/estudio-educador/educatorPromptEngine.ts";

const TEXT_MODEL = "gemini-4-hydrogen";
const TEXT_FALLBACK_MODEL = "gemini-3.1-flash-lite";

// Per-IP in-memory rate limit to protect Gemini quota
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 25;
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

function classifyError(err: unknown): { status: number; error: string } {
  const errObj = err as { status?: number; message?: string } | null;
  const status = typeof errObj?.status === "number" ? errObj.status : 502;
  const msg = typeof errObj?.message === "string" ? errObj.message : String(err);

  if (status === 429 || msg.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      error:
        "Limite temporário de requisições da IA Gemini atingido. Aguarde alguns segundos e tente novamente.",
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
    };
  }
  if (msg.includes("AbortError") || msg.includes("timeout")) {
    return {
      status: 504,
      error: "A análise territorial excedeu o tempo limite. Tente novamente em instantes.",
    };
  }
  return {
    status: 502,
    error: "Não foi possível concluir a análise no motor Gemini agora. Tente novamente em instantes.",
  };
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

const diagnosticRequestSchema = z.object({
  mode: z.enum(["prefeitura", "empresa"]).default("prefeitura"),
  orgName: z.string().trim().min(2).max(140),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().min(2).max(40),
  sectorOrProfile: z.string().trim().max(120).optional().default(""),
  schoolsOrTeamsCount: z.string().trim().max(60).optional().default(""),
  localPainNotes: z.string().trim().max(500).optional().default(""),
  permaBaselineNote: z.string().trim().max(220).optional().default(""),
});

const artBriefRequestSchema = z.object({
  mode: z.enum(["prefeitura", "empresa"]).default("prefeitura"),
  orgName: z.string().trim().min(2).max(140),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().max(40).optional().default(""),
  sceneFocus: z.string().trim().min(2).max(180),
  primaryHex: z.string().trim().regex(/^#[0-9A-Fa-f]{6}$/).default("#0284C7"),
  accentHex: z.string().trim().regex(/^#[0-9A-Fa-f]{6}$/).default("#F59E0B"),
});

export function createCityStudioRouter(): express.Router {
  const router = express.Router();

  // 1. Skill de Diagnóstico Territorial Local (Google Search Grounding + Mapeamento dos 40 Módulos)
  router.post("/local-diagnostic", async (req, res) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    if (!checkRateLimit(ip)) {
      res.status(429).json({
        error: "Muitas análises territoriais seguidas. Aguarde alguns minutos e tente novamente.",
      });
      return;
    }

    const parsed = diagnosticRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Informe ao menos o nome da prefeitura/empresa, cidade e UF para rodar o diagnóstico local.",
      });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: "Motor Gemini não configurado (GEMINI_API_KEY ausente em Settings > Secrets).",
      });
      return;
    }

    const {
      mode,
      orgName,
      city,
      state,
      sectorOrProfile,
      schoolsOrTeamsCount,
      localPainNotes,
      permaBaselineNote,
    } = parsed.data;

    const allModules = getAllEducatorModules();
    const compactCatalog = allModules
      .map((m) => `${m.key} | ${m.trackLabel} | ${m.numberLabel}: ${m.title}`)
      .join("\n");

    const locationLabel = `${city} - ${state.toUpperCase()}`;

    try {
      // Stage 1: Real Web Grounding via Google Search (IBGE / INEP / RAPS / INSS estadual)
      let groundedNotes = "";
      const groundingSources: Array<{ title: string; uri: string }> = [];

      try {
        const searchPrompt =
          mode === "prefeitura"
            ? `Pesquise dados públicos oficiais e recentes (IBGE, Censo Escolar INEP, Secretaria de Saúde/RAPS e panorama estadual de saúde mental / afastamentos INSS) sobre o município brasileiro de ${city} (${state}). Foque em: perfil populacional, tamanho aproximado da rede escolar/estudantes se disponível em fontes públicas, e desafios públicos documentados de saúde mental, educação e bem-estar no estado/município. Regras estritas: cite apenas fatos encontrados na busca; quando um dado municipal específico (como índice local de felicidade ou taxa exata municipal de afastamento docente) não existir em base aberta, declare explicitamente que deverá ser coletado na Fase 1 via Pesquisa PERMA Municipal. Responda de forma objetiva em português (máximo 250 palavras).`
            : `Pesquise o contexto público recente da NR-1 (Portaria MTE nº 1.419/2024 — riscos psicossociais no GRO/PGR) e afastamentos trabalhistas por saúde mental (MPS/INSS Brasil e estado de ${state}) relevantes para uma organização em ${city}/${state} do setor "${sectorOrProfile || "serviços/indústria"}". Cite apenas dados reais encontrados em fontes oficiais e indique quais indicadores internos deverão ser coletados pela pesquisa k-anônima NR-1. Responda objetivamente em português (máximo 250 palavras).`;

        const searchRes = await ai.models.generateContent({
          model: TEXT_MODEL,
          contents: searchPrompt,
          config: {
            tools: [{ googleSearch: {} }],
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            abortSignal: AbortSignal.timeout(25000),
          },
        });

        groundedNotes = (searchRes.text ?? "").trim().slice(0, 2800);
        const chunks = searchRes.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (Array.isArray(chunks)) {
          const seen = new Set<string>();
          for (const chunk of chunks) {
            const web = (chunk as { web?: { uri?: string; title?: string } })?.web;
            if (web?.uri && /^https?:\/\//i.test(web.uri) && !seen.has(web.uri)) {
              seen.add(web.uri);
              groundingSources.push({
                title: (web.title || web.uri).trim().slice(0, 110),
                uri: web.uri.trim().slice(0, 350),
              });
            }
          }
        }
      } catch (searchErr) {
        console.warn("[/api/city-studio/local-diagnostic] Grounded search skipped, continuing with verified RAG:", searchErr);
      }

      // Stage 2: Structured Synthesis mapping local context -> exact modules from the 40-module catalog
      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          executiveSummary: { type: Type.STRING },
          schoolUrgencyBrief: { type: Type.STRING },
          workplaceAbsenteeismNote: { type: Type.STRING },
          permaPriorityPillars: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                pillar: { type: Type.STRING },
                whyItMattersLocally: { type: Type.STRING },
                firstAction: { type: Type.STRING },
              },
              required: ["pillar", "whyItMattersLocally", "firstAction"],
            },
          },
          recommendedModules: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                moduleKey: { type: Type.STRING },
                reason: { type: Type.STRING },
                targetAudience: { type: Type.STRING },
              },
              required: ["moduleKey", "reason", "targetAudience"],
            },
          },
          campaignChannels: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                channel: { type: Type.STRING },
                tactic: { type: Type.STRING },
              },
              required: ["channel", "tactic"],
            },
          },
          indicatorsToCollectPhase1: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: [
          "executiveSummary",
          "schoolUrgencyBrief",
          "workplaceAbsenteeismNote",
          "permaPriorityPillars",
          "recommendedModules",
          "campaignChannels",
          "indicatorsToCollectPhase1",
        ],
      };

      const synthesisPrompt = `Você é a Skill de Inteligência Territorial & Saúde Mental Preventiva (PAA v4.0) do Ecossistema Minha Felicidade.

DADOS DA ORGANIZAÇÃO:
- Modo: ${mode === "prefeitura" ? "Prefeitura / Município (Cidade Feliz)" : "Empresa Privada / NR-1 & PGR Psicossocial"}
- Instituição: ${orgName}
- Localidade: ${locationLabel}
- Perfil / Setor: ${sectorOrProfile || "Multissetorial"}
- Escolas / Equipes informadas pelo gestor: ${schoolsOrTeamsCount || "Não informado"}
- Principais dores locais relatadas: ${localPainNotes || "Prevenção de ansiedade juvenil, sobrecarga docente e saúde mental no trabalho"}
- Linha de base PERMA local informada: ${permaBaselineNote || "A coletar via Pesquisa PERMA Fase 1"}

CONTEXTO PÚBLICO OBTIDO VIA BUSCA OFICIAL:
${groundedNotes || "Sem dados adicionais da busca web; use exclusivamente marcos verificados (OMS 1 em 7 adolescentes, CASEL +11 pontos percentis, MPS/INSS 472 mil+ afastamentos mentais no Brasil em 2024, Portaria MTE 1.419/2024 NR-1) e deixe claro o que será coletado localmente na Fase 1."}

CATÁLOGO EXATO DOS 40 MÓDULOS REAIS DO ECOSSISTEMA (USE SOMENTE ESTES moduleKey):
${compactCatalog}

REGRAS PAA v4.0:
1. NUNCA invente taxas municipais de afastamento ou índices de felicidade fictícios. Separe o que é dado público real (da busca acima ou marco nacional OMS/INSS/CASEL) do que será medido na Fase 1 local.
2. Escolha exatamente 5 módulos reais do catálogo acima (copiando o moduleKey exato) que melhor endereçam as dores locais de ${orgName} (${locationLabel}).
3. Gere 3 pilares PERMA+V prioritários, 4 canais práticos de divulgação/engajamento (incluindo TV dos ônibus/espaços públicos ou intranet NR-1 + escolas + famílias) e 4 indicadores locais para coletar na Fase 1.
4. Responda em português do Brasil claro, executivo, acolhedor e persuasivo para prefeitos, secretários e diretores de RH.`;

      let rawJson = "";
      try {
        const resMain = await ai.models.generateContent({
          model: TEXT_MODEL,
          contents: synthesisPrompt,
          config: {
            responseMimeType: "application/json",
            responseSchema,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            abortSignal: AbortSignal.timeout(30000),
          },
        });
        rawJson = resMain.text ?? "";
      } catch {
        const resFallback = await ai.models.generateContent({
          model: TEXT_FALLBACK_MODEL,
          contents: synthesisPrompt,
          config: {
            responseMimeType: "application/json",
            responseSchema,
            abortSignal: AbortSignal.timeout(30000),
          },
        });
        rawJson = resFallback.text ?? "";
      }

      const structured = parseJsonSafe<{
        executiveSummary: string;
        schoolUrgencyBrief: string;
        workplaceAbsenteeismNote: string;
        permaPriorityPillars: Array<{
          pillar: string;
          whyItMattersLocally: string;
          firstAction: string;
        }>;
        recommendedModules: Array<{
          moduleKey: string;
          reason: string;
          targetAudience: string;
        }>;
        campaignChannels: Array<{
          channel: string;
          tactic: string;
        }>;
        indicatorsToCollectPhase1: string[];
      }>(rawJson);

      if (!structured) {
        res.status(502).json({ error: "Não foi possível estruturar o diagnóstico local. Tente novamente." });
        return;
      }

      const byKey = new Map(allModules.map((m) => [m.key, m]));
      const validatedModules = (structured.recommendedModules || [])
        .map((item) => {
          const matched = byKey.get(item.moduleKey);
          if (!matched) return null;
          return {
            moduleKey: matched.key,
            title: `${matched.numberLabel} · ${matched.title}`,
            trackLabel: matched.trackLabel,
            reason: String(item.reason || "").trim().slice(0, 260),
            targetAudience: String(item.targetAudience || "Comunidade").trim().slice(0, 80),
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null)
        .slice(0, 6);

      // Guarantee at least 4 real catalog modules even if model returned partial keys
      if (validatedModules.length < 4) {
        for (const fallbackMod of allModules.slice(0, 5)) {
          if (validatedModules.some((m) => m.moduleKey === fallbackMod.key)) continue;
          validatedModules.push({
            moduleKey: fallbackMod.key,
            title: `${fallbackMod.numberLabel} · ${fallbackMod.title}`,
            trackLabel: fallbackMod.trackLabel,
            reason: fallbackMod.summary.slice(0, 220),
            targetAudience: mode === "prefeitura" ? "Escolas & Cidadãos" : "Equipes & Lideranças",
          });
          if (validatedModules.length >= 5) break;
        }
      }

      res.json({
        ok: true,
        model: TEXT_MODEL,
        diagnostic: {
          locationLabel,
          mode,
          executiveSummary: String(structured.executiveSummary || "").trim().slice(0, 900),
          schoolUrgencyBrief: String(structured.schoolUrgencyBrief || "").trim().slice(0, 520),
          workplaceAbsenteeismNote: String(structured.workplaceAbsenteeismNote || "").trim().slice(0, 520),
          permaPriorityPillars: (structured.permaPriorityPillars || []).slice(0, 4),
          recommendedModules: validatedModules,
          campaignChannels: (structured.campaignChannels || []).slice(0, 5),
          indicatorsToCollectPhase1: (structured.indicatorsToCollectPhase1 || []).slice(0, 5),
          groundingSources: groundingSources.slice(0, 6),
          generatedAtIso: new Date().toISOString(),
        },
      });
    } catch (err) {
      console.error("[/api/city-studio/local-diagnostic] error:", err);
      const { status, error } = classifyError(err);
      res.status(status).json({ error });
    }
  });

  // 2. Diretor de Arte In-Page (Prompts Hollywood + Guia de Anexos para Hero, TV de Ônibus, Mural e PDF)
  router.post("/generate-art-brief", async (req, res) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: "Limite temporário atingido. Aguarde alguns instantes." });
      return;
    }

    const parsed = artBriefRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Informe os dados da instituição e o cenário desejado." });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: "Motor Gemini não configurado (GEMINI_API_KEY ausente em Settings > Secrets).",
      });
      return;
    }

    const { mode, orgName, city, state, sceneFocus, primaryHex, accentHex } = parsed.data;
    const schema = {
      type: Type.OBJECT,
      properties: {
        heroPromptEn: { type: Type.STRING },
        busTvPromptEn: { type: Type.STRING },
        schoolMuralPromptEn: { type: Type.STRING },
        lightingNotesPt: { type: Type.STRING },
        suggestedHeadlinePt: { type: Type.STRING },
        suggestedSubheadlinePt: { type: Type.STRING },
      },
      required: [
        "heroPromptEn",
        "busTvPromptEn",
        "schoolMuralPromptEn",
        "lightingNotesPt",
        "suggestedHeadlinePt",
        "suggestedSubheadlinePt",
      ],
    };

    try {
      const prompt = `Crie uma direção fotográfica cinematográfica nível Hollywood/estúdio para a identidade visual White-Label de "${orgName}" (${city}${state ? `/${state}` : ""}), modo ${mode === "prefeitura" ? "Prefeitura Cidade Feliz" : "Empresa NR-1"}.
Cenário desejado pelo gestor: ${sceneFocus}.
Paleta extraída da logomarca: Primária ${primaryHex}, Acento ${accentHex}.
Regras:
- heroPromptEn, busTvPromptEn e schoolMuralPromptEn devem ser prompts hiper-realistas em inglês (fotografia editorial 35mm, golden hour / iluminação de estúdio, profundidade atmosférica, zero texto/letras na imagem, enquadramento 16:9).
- lightingNotesPt, suggestedHeadlinePt (máximo 10 palavras) e suggestedSubheadlinePt (máximo 24 palavras) devem estar em português do Brasil claro e inspirador.`;

      let rawBriefText = "";
      let usedModel = TEXT_MODEL;
      try {
        const result = await ai.models.generateContent({
          model: TEXT_MODEL,
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: schema,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            abortSignal: AbortSignal.timeout(25000),
          },
        });
        rawBriefText = result.text ?? "";
      } catch {
        usedModel = TEXT_FALLBACK_MODEL;
        const fallbackRes = await ai.models.generateContent({
          model: TEXT_FALLBACK_MODEL,
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: schema,
            abortSignal: AbortSignal.timeout(25000),
          },
        });
        rawBriefText = fallbackRes.text ?? "";
      }

      const brief = parseJsonSafe<Record<string, string>>(rawBriefText);
      if (!brief) {
        res.status(502).json({ error: "Não foi possível gerar a direção visual agora." });
        return;
      }

      res.json({ ok: true, model: usedModel, brief });
    } catch (err) {
      console.error("[/api/city-studio/generate-art-brief] error:", err);
      const { status, error } = classifyError(err);
      res.status(status).json({ error });
    }
  });

  // 3. Skill Diretor de Arte IA Multimodal — Classificação Semântica das Cores Reais da Logomarca
  const analyzeLogoRequestSchema = z.object({
    imageBase64: z.string().min(100).max(2_200_000),
    mimeType: z.enum(["image/png", "image/jpeg", "image/webp"]).default("image/png"),
    candidateSwatches: z
      .array(
        z.object({
          hex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
          coveragePct: z.number().min(0).max(100),
        }),
      )
      .min(1)
      .max(6),
    orgName: z.string().trim().max(140).optional().default(""),
    mode: z.enum(["prefeitura", "empresa"]).default("prefeitura"),
  });

  router.post("/analyze-logo", async (req, res) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    if (!checkRateLimit(ip)) {
      res.status(429).json({
        error: "Limite temporário de análises visuais atingido. Aguarde alguns instantes.",
      });
      return;
    }

    const parsed = analyzeLogoRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Envie uma logomarca válida com ao menos uma amostra de cor detectada.",
      });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: "Motor Gemini não configurado (GEMINI_API_KEY ausente em Settings > Secrets).",
      });
      return;
    }

    const { imageBase64, mimeType, candidateSwatches, orgName, mode } = parsed.data;
    const hexList = candidateSwatches
      .map((s, idx) => `${idx + 1}. ${s.hex.toUpperCase()} (${s.coveragePct}% da área da marca)`)
      .join("\n");

    const schema = {
      type: Type.OBJECT,
      properties: {
        primaryHex: { type: Type.STRING },
        secondaryHex: { type: Type.STRING },
        accentHex: { type: Type.STRING },
        logoPlateMode: { type: Type.STRING },
        artDirectionNotePt: { type: Type.STRING },
      },
      required: ["primaryHex", "secondaryHex", "accentHex", "logoPlateMode", "artDirectionNotePt"],
    };

    const promptText = `Você é a Skill Diretor de Arte & Identidade Visual Web (padrão Stripe / Material 3 / regra 60-30-10).
Analise esta logomarca real de "${orgName || "Instituição"}" (${mode === "prefeitura" ? "Prefeitura Cidade Feliz" : "Empresa NR-1"}).

CORES EXATAS EXTRAÍDAS DOS PIXELS DA LOGOMARCA:
${hexList}

MISSÃO ESTRITA:
1. Escolha "primaryHex" como a cor institucional PRINCIPAL desta logomarca para conduzir botões de ação (CTAs) e identidade. PREFIRA escolher exatamente um dos HEX listados acima (ou o HEX real dominante que você enxerga no símbolo da marca, jamais inventando cor que não exista na logomarca).
2. Escolha "secondaryHex" como a cor de apoio estrutural presente na logomarca (ou harmonia direta caso a logo seja monocromática).
3. Escolha "accentHex" como o detalhe de destaque/acento presente na logomarca.
4. Defina "logoPlateMode":
   - "dark" se a logomarca tiver letras/símbolos brancos ou muito claros que sumiriam em fundo branco;
   - "light" se a logomarca tiver traços escuros/coloridos ideais para fundo branco limpo.
5. Escreva "artDirectionNotePt" em 1 frase curta em português do Brasil (máximo 150 caracteres) explicando a escolha hierárquica 60-30-10 para esta marca.`;

    try {
      const contents = {
        parts: [
          {
            inlineData: {
              mimeType,
              data: imageBase64,
            },
          },
          { text: promptText },
        ],
      };

      let rawText = "";
      let usedModel = TEXT_MODEL;
      try {
        const result = await ai.models.generateContent({
          model: TEXT_MODEL,
          contents,
          config: {
            responseMimeType: "application/json",
            responseSchema: schema,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            abortSignal: AbortSignal.timeout(22000),
          },
        });
        rawText = result.text ?? "";
      } catch {
        usedModel = TEXT_FALLBACK_MODEL;
        const fallbackRes = await ai.models.generateContent({
          model: TEXT_FALLBACK_MODEL,
          contents,
          config: {
            responseMimeType: "application/json",
            responseSchema: schema,
            abortSignal: AbortSignal.timeout(22000),
          },
        });
        rawText = fallbackRes.text ?? "";
      }

      const parsedOut = parseJsonSafe<{
        primaryHex?: string;
        secondaryHex?: string;
        accentHex?: string;
        logoPlateMode?: string;
        artDirectionNotePt?: string;
      }>(rawText);

      const hexRegex = /^#[0-9A-Fa-f]{6}$/;
      if (!parsedOut || !parsedOut.primaryHex || !hexRegex.test(parsedOut.primaryHex.trim())) {
        res.status(502).json({
          error: "A análise visual não retornou uma paleta válida. Tente novamente.",
        });
        return;
      }

      const safePlate =
        parsedOut.logoPlateMode === "dark" || parsedOut.logoPlateMode === "neutral"
          ? parsedOut.logoPlateMode
          : "light";

      res.json({
        ok: true,
        model: usedModel,
        analysis: {
          primaryHex: parsedOut.primaryHex.trim().toUpperCase(),
          secondaryHex:
            parsedOut.secondaryHex && hexRegex.test(parsedOut.secondaryHex.trim())
              ? parsedOut.secondaryHex.trim().toUpperCase()
              : undefined,
          accentHex:
            parsedOut.accentHex && hexRegex.test(parsedOut.accentHex.trim())
              ? parsedOut.accentHex.trim().toUpperCase()
              : undefined,
          logoPlateMode: safePlate,
          artDirectionNotePt: String(parsedOut.artDirectionNotePt || "").trim().slice(0, 180),
        },
      });
    } catch (err) {
      console.error("[/api/city-studio/analyze-logo] error:", err);
      const { status, error } = classifyError(err);
      res.status(status).json({ error });
    }
  });

  return router;
}
