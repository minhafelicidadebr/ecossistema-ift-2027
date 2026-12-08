import crypto from "node:crypto";
import express from "express";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { z } from "zod";
import {
  addNr1Lead,
  claimNr1AdminPasscode,
  createNr1SubscriptionIntent,
  getNr1AdminAuthStatus,
  getNr1SurveyAggregate,
  issueNr1AdminToken,
  listNr1Documents,
  listNr1Leads,
  recordNr1SurveyResponse,
  saveNr1Document,
  serializeNr1LeadsCsv,
  verifyNr1AdminPasscode,
  verifyNr1AdminToken,
} from "./nr1-store.ts";

const GEMINI_MODEL = "gemini-4-hydrogen";
const GEMINI_FALLBACK_MODEL = "gemini-3.1-flash-lite";
const GEMINI_PRIMARY_TIMEOUT_MS = 35_000;
const GEMINI_STREAM_TIMEOUT_MS = 45_000;
const GEMINI_FALLBACK_TIMEOUT_MS = 35_000;
const GEMINI_FALLBACK_STREAM_TIMEOUT_MS = 45_000;

function createGeminiClient(): GoogleGenAI | null {
  const rawKey = process.env.GEMINI_API_KEY?.trim();
  const apiKey = rawKey ? rawKey.replace(/^["']|["']$/g, "").trim() : "";
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: { "User-Agent": "aistudio-build" },
    },
  });
}

async function generateNr1Text(systemInstruction: string, prompt: string): Promise<string | null> {
  const ai = createGeminiClient();
  if (!ai) return null;
  try {
    const res = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        abortSignal: AbortSignal.timeout(GEMINI_PRIMARY_TIMEOUT_MS),
      },
    });
    return res.text?.trim() || null;
  } catch {
    try {
      const res = await ai.models.generateContent({
        model: GEMINI_FALLBACK_MODEL,
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          systemInstruction,
          abortSignal: AbortSignal.timeout(GEMINI_FALLBACK_TIMEOUT_MS),
        },
      });
      return res.text?.trim() || null;
    } catch {
      return null;
    }
  }
}

export function createNr1Router(): express.Router {
  const router = express.Router();

  // Isolated health & capability check for the NR-1 bounded context
  router.get("/health", (_req, res) => {
    res.json({
      ok: true,
      service: "nr1-da-felicidade-backend",
      isolated: true,
      aiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
      mercadoPagoConfigured: Boolean(process.env.NR1_MERCADOPAGO_ACCESS_TOKEN?.trim()),
    });
  });

  // 1. Driver AI Chat (SSE streaming compatible with DriverChatbot.tsx)
  const driverChatSchema = z.object({
    driverName: z.string().trim().min(1).max(120).optional(),
    driverSlug: z.string().trim().max(80).optional(),
    driverSummary: z.string().trim().max(600).optional(),
    messages: z
      .array(
        z.object({
          role: z.enum(["user", "assistant", "system"]).default("user"),
          content: z.string().trim().min(1).max(1600),
        }),
      )
      .min(1)
      .max(16),
  });

  router.post("/ai/driver-chat", async (req, res) => {
    const parsed = driverChatSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Envie uma mensagem válida para a consultora do driver." });
      return;
    }

    const { driverName, driverSummary, messages } = parsed.data;
    const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
    const systemInstruction =
      `Você é a Sra. EstratégIA, consultora especialista em Saúde Mental no Trabalho, NR-1 (GRO/PGR, Portaria MTE nº 1.419/2024) e Psicologia Organizacional do Instituto Felicidade para Todos. ` +
      `Contexto do Driver: ${driverName ?? "Gestão Psicossocial NR-1"}. ${driverSummary ?? ""} ` +
      `Responda em português brasileiro claro, prático e baseado em evidências (sem diagnósticos clínicos nem promessas jurídicas absolutas). ` +
      `Estruture a resposta em até 180 palavras com: (1) leitura técnica do risco/driver, (2) 2 ações preventivas concretas para liderança/RH/SESMT e (3) evidência auditável recomendada para o PGR.`;

    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    const ai = createGeminiClient();
    if (ai) {
      const contents = messages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));
      let wroteChunk = false;
      const streamAttempt = async (model: string, timeoutMs: number, thinkingLevel?: ThinkingLevel) => {
        const stream = await ai.models.generateContentStream({
          model,
          contents,
          config: {
            systemInstruction,
            ...(thinkingLevel ? { thinkingConfig: { thinkingLevel } } : {}),
            abortSignal: AbortSignal.timeout(timeoutMs),
          },
        });
        for await (const chunk of stream) {
          if (chunk.text) {
            wroteChunk = true;
            res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: chunk.text } }] })}\n\n`);
          }
        }
      };

      try {
        await streamAttempt(GEMINI_MODEL, GEMINI_STREAM_TIMEOUT_MS, ThinkingLevel.LOW);
        res.write("data: [DONE]\n\n");
        res.end();
        return;
      } catch {
        if (wroteChunk) {
          res.write("data: [DONE]\n\n");
          res.end();
          return;
        }
        try {
          await streamAttempt(GEMINI_FALLBACK_MODEL, GEMINI_FALLBACK_STREAM_TIMEOUT_MS);
          res.write("data: [DONE]\n\n");
          res.end();
          return;
        } catch {
          if (wroteChunk) {
            res.write("data: [DONE]\n\n");
            res.end();
            return;
          }
          // graceful fallback below
        }
      }
    }

    const fallbackText =
      `### Leitura Técnica — ${driverName ?? "Driver NR-1"}\n\n` +
      `Sobre sua questão ("${lastUser.slice(0, 120)}"), no escopo do **Capítulo 1.5 da NR-1 (GRO/PGR)**:\n\n` +
      `1. **Mapeamento objetivo:** registre o fator organizacional por GHE/unidade (demandas, clareza de papéis, suporte de liderança ou autonomia) mantendo o anonimato (mínimo de 5 respondentes).\n` +
      `2. **Ação preventiva de 30 dias:** defina 1 medida administrativa de ajuste de fluxo de trabalho com responsável nominal, prazo e indicador de verificação.\n` +
      `3. **Evidência auditável para o PGR:** arquive ata da reunião de devolutiva com lideranças, checklist de controle implementado e nova leitura no ciclo seguinte.`;

    res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: fallbackText } }] })}\n\n`);
    res.write("data: [DONE]\n\n");
    res.end();
  });

  // 2. Driver Interactive Dynamic Generator
  const driverDynamicSchema = z.object({
    driverName: z.string().trim().min(1).max(120),
    driverDescription: z.string().trim().max(600).optional(),
    teamSize: z.string().trim().max(40).optional(),
    duration: z.string().trim().max(40).optional(),
    focus: z.string().trim().max(240).optional(),
  });

  router.post("/ai/driver-dynamic", async (req, res) => {
    const parsed = driverDynamicSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Parâmetros inválidos para gerar a dinâmica." });
      return;
    }

    const { driverName, driverDescription, teamSize, duration, focus } = parsed.data;
    const prompt = `Crie uma dinâmica corporativa estruturada para o driver "${driverName}" (${driverDescription ?? ""}), equipe ${teamSize ?? "8 a 15 pessoas"}, duração ${duration ?? "20 minutos"}, foco: ${focus ?? "prevenção de riscos psicossociais NR-1"}. Inclua objetivo, roteiro passo a passo, perguntas disparadoras e registro de evidência para PGR.`;
    const generated = await generateNr1Text(
      "Você é especialista em dinâmicas organizacionais baseadas em Psicologia Positiva e NR-1 (GRO/PGR). Responda em Markdown limpo e objetivo.",
      prompt,
    );

    const content =
      generated ??
      `## Dinâmica Prática: ${driverName}\n\n` +
        `**Duração sugerida:** ${duration ?? "20 min"} · **Grupo:** ${teamSize ?? "8 a 15 pessoas"}\n\n` +
        `1. **Abertura de Segurança Psicológica (4 min):** o facilitador apresenta o driver *${driverName}* como fator de organização do trabalho (nunca como avaliação pessoal).\n` +
        `2. **Mapeamento de Fricções Reais (8 min):** em duplas, listar 1 obstáculo recorrente da semana e 1 ajuste concreto de processo.\n` +
        `3. **Acordo de Melhoria Verificável (5 min):** o time escolhe 1 ajuste piloto para 15 dias com responsável e critério de sucesso.\n` +
        `4. **Registro PGR (3 min):** registrar presença agregada e ação acordada no Plano de Ação do console NR-1.`;

    res.json({ ok: true, content, dynamic: content });
  });

  // 3. Sra. EstratégIA Rewrite & Executive Strategy Chat
  const strategiaSchema = z.object({
    action: z.string().trim().max(60).optional(),
    text: z.string().trim().max(2500).optional(),
    prompt: z.string().trim().max(2500).optional(),
    context: z.union([z.string().max(1500), z.record(z.string(), z.unknown())]).optional(),
    tone: z.string().trim().max(60).optional(),
  });

  router.post("/ai/strategia-rewrite", async (req, res) => {
    const parsed = strategiaSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Solicitação inválida para a Sra. EstratégIA." });
      return;
    }

    const baseInput = parsed.data.prompt || parsed.data.text || "Estruturar recomendação técnica de GRO/PGR NR-1";
    const contextStr =
      typeof parsed.data.context === "string"
        ? parsed.data.context
        : parsed.data.context
          ? JSON.stringify(parsed.data.context).slice(0, 900)
          : "";

    const generated = await generateNr1Text(
      "Você é a Sra. EstratégIA, consultora executiva do NR-1 da Felicidade (Instituto Felicidade para Todos). Entregue orientações técnicas, claras e auditáveis alinhadas à NR-1 (Portaria MTE nº 1.419/2024), AEP/AET e Lei 14.831/2024. Nunca substitua parecer jurídico formal.",
      `${baseInput}\n\nContexto adicional: ${contextStr}`,
    );

    const output =
      generated ??
      `### Síntese Executiva — Sra. EstratégIA (NR-1 / GRO)\n\n` +
        `Com base no contexto informado, recomenda-se priorizar:\n` +
        `- **Hierarquia de Controles (NR-1 item 1.5.5.1.2):** atuar primeiro na eliminação/reorganização de sobrecargas e ambiguidades de papel antes de ações exclusivamente educativas.\n` +
        `- **Rastreabilidade no PGR:** vincular cada medida a um GHE, responsável nominal, prazo trimestral e indicador de eficácia.\n` +
        `- **Evidência Contínua:** documentar a escuta anônima e a revisão após mudanças organizacionais relevantes.`;

    res.json({
      ok: true,
      rewritten: output,
      content: output,
      reply: output,
      model: generated ? GEMINI_MODEL : "fallback-verified",
    });
  });

  router.post("/ai/estrategia-chat", async (req, res) => {
    const parsed = driverChatSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Envie uma mensagem válida." });
      return;
    }
    const lastMsg = [...parsed.data.messages].reverse().find((m) => m.role === "user")?.content ?? "";
    const generated = await generateNr1Text(
      "Você é a Sra. EstratégIA, especialista em governança de riscos psicossociais NR-1 (GRO/PGR), COPSOQ, AEP/AET e Lei 14.831/2024. Responda em português executivo claro e estruturado.",
      lastMsg,
    );
    res.json({
      ok: true,
      reply:
        generated ??
        `Para avançar com segurança na governança NR-1 sobre "${lastMsg.slice(0, 100)}", estruturamos o fluxo em 3 passos: (1) diagnóstico anônimo por GHE, (2) classificação na Matriz de Critérios e (3) Plano de Ação com evidências arquivadas no PGR.`,
    });
  });

  // 4. NEXO Driver Recommendations Engine
  const nexoSchema = z.object({
    cycle_id: z.string().trim().max(80).optional(),
    cycleId: z.string().trim().max(80).optional(),
    company_id: z.string().trim().max(80).optional(),
    top_risks: z.array(z.string().trim().max(120)).max(12).optional(),
  });

  router.post("/nexo/recommendations", (req, res) => {
    const parsed = nexoSchema.safeParse(req.body ?? {});
    if (!parsed.success) {
      res.status(400).json({ error: "Parâmetros inválidos para recomendações NEXO." });
      return;
    }
    const cycleId = parsed.data.cycle_id ?? parsed.data.cycleId ?? "pilot-cycle-2026-q1";
    res.json({
      id: `nexo_run_${crypto.randomBytes(4).toString("hex")}`,
      cycle_id: cycleId,
      generated_at: new Date().toISOString(),
      status: "completed",
      recommendations: [
        {
          driver_slug: "autonomia",
          driver_name: "Autonomia & Clareza de Papéis",
          priority: "alta",
          rationale: "Reduz tensão decisória e retrabalho mapeados nos fatores psicossociais do GRO.",
          suggested_actions: [
            "Formalizar matriz de responsabilidades (RACI) nas lideranças de linha",
            "Revisar metas conflitantes em reuniões quinzenais de alinhamento",
          ],
        },
        {
          driver_slug: "suporte-social",
          driver_name: "Suporte da Liderança & Segurança Psicológica",
          priority: "alta",
          rationale: "Fator protetivo de maior impacto na mitigação de estresse crônico ocupacional.",
          suggested_actions: [
            "Implementar rotina de 1:1 estruturada de 15 minutos por equipe",
            "Capacitar gestores na condução de feedbacks não punitivos",
          ],
        },
        {
          driver_slug: "ritmo-equilibrio",
          driver_name: "Ritmo Sustentável & Recuperação",
          priority: "moderada",
          rationale: "Previne esgotamento em picos operacionais e melhora previsibilidade de entregas.",
          suggested_actions: [
            "Estabelecer janela de foco sem reuniões em 2 manhãs da semana",
            "Monitorar horas extras recorrentes por GHE como gatilho de revisão do PGR",
          ],
        },
      ],
    });
  });

  // 5. Document & PDF Generation Engine
  const docGenSchema = z.object({
    cycle_id: z.string().trim().max(80).optional(),
    kind: z.string().trim().min(1).max(80).default("inventario_pgr"),
    companyName: z.string().trim().max(160).optional(),
    title: z.string().trim().max(180).optional(),
  });

  router.post("/documents/generate", async (req, res) => {
    const parsed = docGenSchema.safeParse(req.body ?? {});
    if (!parsed.success) {
      res.status(400).json({ error: "Parâmetros inválidos para geração documental." });
      return;
    }
    const kindLabels: Record<string, string> = {
      inventario_pgr: "Inventário Preliminar de Riscos Psicossociais (GRO/PGR)",
      plano_acao: "Plano de Ação Preventivo NR-1",
      relatorio_executivo: "Relatório Executivo de Governança Psicossocial",
      dossie_aep: "Dossiê de Avaliação Ergonômica Preliminar (AEP)",
    };
    const title = parsed.data.title || kindLabels[parsed.data.kind] || `Documento Técnico NR-1 (${parsed.data.kind})`;
    const saved = await saveNr1Document({
      cycleId: parsed.data.cycle_id ?? "pilot-cycle-2026-q1",
      kind: parsed.data.kind,
      title,
      version: "v1.0",
      summary:
        "Documento técnico estruturado conforme Capítulo 1.5 da NR-1 (Portaria MTE nº 1.419/2024), com Privacy Vault ativo e rastreabilidade de revisões.",
      sections: [
        {
          heading: "1. Enquadramento Normativo & Escopo",
          body: "Gerenciamento de Riscos Ocupacionais (GRO/PGR) contemplando fatores de riscos psicossociais relacionados ao trabalho, em caráter técnico de apoio à gestão de SST/RH.",
        },
        {
          heading: "2. Metodologia de Escuta & Privacidade (LGPD)",
          body: "Coleta anônima por token com supressão automática de grupos com menos de 5 respondentes (k-anonimato), garantindo sigilo individual.",
        },
        {
          heading: "3. Matriz de Priorização & Controles",
          body: "Classificação por Probabilidade × Severidade vinculada a medidas administrativas, organizacionais e educativas com responsáveis e prazos auditáveis.",
        },
      ],
    });
    res.status(201).json({ ok: true, document: saved });
  });

  router.get("/documents", async (_req, res) => {
    res.json({ documents: await listNr1Documents() });
  });

  router.post("/documents/pdf", (req, res) => {
    const schema = z.object({
      title: z.string().trim().min(1).max(180).default("Relatório Técnico NR-1 da Felicidade"),
      subtitle: z.string().trim().max(240).optional(),
      driverName: z.string().trim().max(120).optional(),
      content: z.string().trim().max(8000).optional(),
    });
    const parsed = schema.safeParse(req.body ?? {});
    if (!parsed.success) {
      res.status(400).json({ error: "Dados inválidos para gerar o PDF." });
      return;
    }
    res.json({
      ok: true,
      generatedAt: new Date().toISOString(),
      title: parsed.data.title,
      subtitle: parsed.data.subtitle ?? "Instituto Felicidade para Todos · NR-1 da Felicidade",
      content:
        parsed.data.content ??
        `Relatório técnico-orientativo do driver ${parsed.data.driverName ?? "NR-1 GRO/PGR"} gerado pelo backend isolado /api/nr1.`,
    });
  });

  // 6. Anonymous Token Survey Intake + Privacy Vault (k >= 5)
  const respondSchema = z.object({
    unitLabel: z.string().trim().min(1).max(120).default("Unidade Geral"),
    scores: z.record(z.string().max(60), z.number().min(0).max(100)),
  });

  router.post("/respond/:token", async (req, res) => {
    const token = typeof req.params.token === "string" ? req.params.token.trim().slice(0, 80) : "";
    if (!token || !/^[a-zA-Z0-9_-]{4,80}$/.test(token)) {
      res.status(400).json({ error: "Token de pesquisa inválido." });
      return;
    }
    const parsed = respondSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Respostas inválidas." });
      return;
    }
    const saved = await recordNr1SurveyResponse({
      token,
      unitLabel: parsed.data.unitLabel,
      scores: parsed.data.scores,
    });
    res.status(201).json({ ok: true, ...saved });
  });

  router.get("/respond/:token/aggregate", async (req, res) => {
    const token = typeof req.params.token === "string" ? req.params.token.trim().slice(0, 80) : "";
    if (!token || !/^[a-zA-Z0-9_-]{4,80}$/.test(token)) {
      res.status(400).json({ error: "Token inválido." });
      return;
    }
    res.json(await getNr1SurveyAggregate(token));
  });

  // 7. Isolated Corporate B2B Lead Intake
  const nr1LeadSchema = z.object({
    name: z.string().trim().min(2, "Informe seu nome completo.").max(120),
    email: z.string().trim().email("Informe um e-mail corporativo válido.").max(180),
    company: z.string().trim().min(2, "Informe o nome da empresa ou consultoria.").max(160),
    role: z.string().trim().max(100).optional().default("RH / Liderança"),
    employeesBand: z.string().trim().max(60).optional().default("51–250 colaboradores"),
    interest: z.enum(["piloto", "essencial", "governanca", "consultoria"]).optional().default("piloto"),
    notes: z.string().trim().max(600).optional(),
  });

  router.post("/leads", async (req, res) => {
    const parsed = nr1LeadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || "Dados corporativos inválidos." });
      return;
    }
    const saved = await addNr1Lead(parsed.data);
    res.status(201).json({ ok: true, leadId: saved.id, createdAt: saved.createdAt });
  });

  // 8. Isolated NR-1 Billing (Mercado Pago / B2B Subscription Contract)
  const subscriptionSchema = z.object({
    planCode: z.enum(["nr1_essencial", "nr1_governanca", "nr1_consultoria", "nr1_enterprise"]),
    companyName: z.string().trim().min(2).max(160),
    email: z.string().trim().email().max(180),
    billingCycle: z.enum(["mensal", "anual"]).default("mensal"),
  });

  const PLAN_PRICES: Record<string, number> = {
    nr1_essencial: 490,
    nr1_governanca: 990,
    nr1_consultoria: 1890,
    nr1_enterprise: 3490,
  };

  router.post("/billing/subscription", async (req, res) => {
    const parsed = subscriptionSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Dados de assinatura corporativa inválidos." });
      return;
    }
    const base = PLAN_PRICES[parsed.data.planCode] ?? 990;
    const amountBrl = parsed.data.billingCycle === "anual" ? Math.round(base * 0.82 * 12) : base;
    const intent = await createNr1SubscriptionIntent({
      planCode: parsed.data.planCode,
      companyName: parsed.data.companyName,
      email: parsed.data.email,
      billingCycle: parsed.data.billingCycle,
      amountBrl,
      status: "pending_checkout",
      provider: process.env.NR1_MERCADOPAGO_ACCESS_TOKEN?.trim() ? "mercado_pago" : "faturamento_b2b",
    });
    res.status(201).json({
      ok: true,
      subscription: intent,
      message:
        "Solicitação corporativa registrada no ambiente reservado NR-1. Nossa equipe ou gateway Mercado Pago enviará o link de ativação.",
    });
  });

  router.post("/billing/webhook", (req, res) => {
    const secret = process.env.NR1_MERCADOPAGO_WEBHOOK_SECRET?.trim();
    if (!secret) {
      res.status(503).json({ error: "Webhook Mercado Pago não configurado no ambiente." });
      return;
    }
    const providedSig = String(req.headers["x-signature"] ?? "");
    const expected = crypto
      .createHmac("sha256", secret)
      .update(JSON.stringify(req.body ?? {}))
      .digest("hex");
    const sigBuf = Buffer.from(providedSig, "utf8");
    const expBuf = Buffer.from(expected, "utf8");
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      res.status(401).json({ error: "Assinatura de webhook inválida." });
      return;
    }
    res.status(200).json({ ok: true, received: true });
  });

  // 9. Protected NR-1 Corporate Admin Endpoints (isolated from educational /api/admin/leads)
  router.get("/admin/status", (_req, res) => {
    res.json(getNr1AdminAuthStatus());
  });

  router.post("/admin/setup", (req, res) => {
    const parsed = z.object({ passcode: z.string().trim().min(8).max(128) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Use uma senha corporativa com ao menos 8 caracteres." });
      return;
    }
    const result = claimNr1AdminPasscode(parsed.data.passcode);
    if (!result.ok) {
      res.status(409).json({ error: result.error });
      return;
    }
    res.json({ ok: true, token: issueNr1AdminToken() });
  });

  router.post("/admin/auth", (req, res) => {
    const parsed = z.object({ passcode: z.string().min(1).max(128) }).safeParse(req.body);
    if (!parsed.success || !verifyNr1AdminPasscode(parsed.data.passcode)) {
      res.status(401).json({ error: "Credencial administrativa NR-1 inválida." });
      return;
    }
    res.json({ ok: true, token: issueNr1AdminToken() });
  });

  const requireNr1Admin: express.RequestHandler = (req, res, next) => {
    if (!verifyNr1AdminToken(req.headers.authorization)) {
      res.status(401).json({ error: "Autenticação administrativa NR-1 necessária." });
      return;
    }
    next();
  };

  router.get("/admin/leads", requireNr1Admin, async (_req, res) => {
    res.json({ leads: await listNr1Leads() });
  });

  router.get("/admin/leads/export.csv", requireNr1Admin, async (_req, res) => {
    const csv = serializeNr1LeadsCsv(await listNr1Leads());
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="leads-corporativos-nr1.csv"');
    res.setHeader("Cache-Control", "no-store");
    res.send(csv);
  });

  return router;
}
