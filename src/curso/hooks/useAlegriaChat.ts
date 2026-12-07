import { useState, useCallback, useEffect, useRef } from "react";
import {
  extractAxisNumberFromPath,
  retrieveGroundedContext,
  searchCanonicalKnowledge,
} from "@/lib/knowledge";
import { matchCuratedKnowledgeAnswer } from "@/lib/alegria-knowledge-bank";
import type { CognitiveDepth } from "@/lib/alegria-page-context";
import { getAlegriaAuthHeaders } from "@/lib/alegria-auth-headers";

export interface AxisModuleChatMeta {
  id: string;
  title: string;
  subtitle?: string;
  scientist?: string;
  keyInsight?: string;
  reference?: string;
}

export interface AlegriaStreamMsg {
  role: "user" | "assistant";
  content: string;
  apiErrorNotice?: string;
  retryPrompt?: string;
  isCuratedFallback?: boolean;
}

const CHAT_URL = "/api/alegria/stream";

/**
 * Resolves any axis identifier ("1", "axis-1", "/ciencia-da-felicidade/eixo-1")
 * to the canonical Axis learning route so the backend always activates the exact
 * Eixo 1–7 Sub-Skill + full PAA v2.0 RAG.
 */
export function resolveAxisWorkspacePath(axisId?: string): string {
  if (!axisId) return "/ciencia-da-felicidade";
  const trimmed = axisId.trim();
  const numericOnly = trimmed.match(/^([1-7])$/);
  if (numericOnly) {
    return `/ciencia-da-felicidade/eixo-${numericOnly[1]}/aprender`;
  }
  const axisPrefixed = trimmed.match(/^axis-([1-7])$/i);
  if (axisPrefixed) {
    return `/ciencia-da-felicidade/eixo-${axisPrefixed[1]}/aprender`;
  }
  const fromPath = extractAxisNumberFromPath(trimmed);
  if (fromPath) {
    return `/ciencia-da-felicidade/eixo-${fromPath}/aprender`;
  }
  return "/ciencia-da-felicidade";
}

export function buildModuleContextSummary(
  axisId?: string,
  moduleMeta?: AxisModuleChatMeta,
): string {
  const path = resolveAxisWorkspacePath(axisId);
  const axisNum = extractAxisNumberFromPath(path);
  const parts: string[] = [
    axisNum
      ? `Formação em Ciência da Felicidade · Eixo 0${axisNum}`
      : "Formação em Ciência da Felicidade (7 Eixos)",
  ];
  if (moduleMeta?.title) parts.push(`Módulo: ${moduleMeta.title}`);
  if (moduleMeta?.scientist) parts.push(`Pesquisador-âncora: ${moduleMeta.scientist}`);
  if (moduleMeta?.keyInsight) parts.push(`Síntese: ${moduleMeta.keyInsight.slice(0, 180)}`);
  if (moduleMeta?.reference) parts.push(`Referência: ${moduleMeta.reference.slice(0, 120)}`);
  return parts.join(" | ").slice(0, 580);
}

function buildCuratedRescueMarkdown(
  input: string,
  axisPath: string,
  moduleMeta?: AxisModuleChatMeta,
): string {
  const normalized = input.trim().toLowerCase();
  const axisNumber = extractAxisNumberFromPath(axisPath);
  const axisLabel = axisNumber ? `Eixo 0${axisNumber}` : "Ciência da Felicidade";

  if (normalized.startsWith("/quiz")) {
    return (
      `**Mini-Quiz de Evocação Ativa (${axisLabel})**\n\n` +
      `Segundo o modelo **PERMA+V** (Seligman, 2011; Butler & Kern, 2016), qual dimensão descreve o estado de absorção plena (*Flow*) estudado por Mihaly Csikszentmihalyi?\n\n` +
      `| Alternativa | Dimensão PERMA+V |\n| :--- | :--- |\n| **A** | Emoções Positivas (P) |\n| **B** | Engajamento (E) |\n| **C** | Significado (M) |\n\n` +
      `Responda com a letra escolhida para validarmos a explicação científica.`
    );
  }

  if (normalized.startsWith("/flashcard")) {
    return (
      `**Flashcard de Revisão (${axisLabel})**\n\n` +
      `- **Frente:** Qual é a principal contribuição de **${moduleMeta?.scientist || "Aristóteles & Seligman"}** neste módulo?\n` +
      `- **Verso:** ${moduleMeta?.keyInsight || "A distinção entre prazer imediato (hedonia) e florescimento com virtude e propósito (eudaimonia), operacionalizada empiricamente no modelo PERMA+V."}\n` +
      `- **Fonte:** *${moduleMeta?.reference || "Seligman (2011); Butler & Kern (2016)"}*`
    );
  }

  if (normalized.startsWith("/tabela")) {
    return (
      `**Síntese Comparativa (${axisLabel})**\n\n` +
      `| Dimensão | Referência Auditada | Aplicação em 60s |\n` +
      `| :--- | :--- | :--- |\n` +
      `| **Conceito Central** | ${moduleMeta?.title || "Florescimento PERMA+V"} | Releia a síntese-chave em voz alta |\n` +
      `| **Base Empírica** | ${moduleMeta?.scientist || "Seligman; Lyubomirsky"} | Identifique 1 limite metodológico |\n` +
      `| **Transferência** | ${moduleMeta?.reference?.slice(0, 48) || "Fonte Verificada"} | Defina 1 micro-hábito para hoje |`
    );
  }

  if (normalized.startsWith("/ted")) {
    const query = input.replace(/^\/ted\s*/i, "").trim();
    const talks = searchCanonicalKnowledge({
      query,
      kind: "ted",
      axisNumber,
      limit: 3,
    });
    const fallback =
      talks.length > 0 ? talks : searchCanonicalKnowledge({ kind: "ted", limit: 3 });
    const rows = fallback
      .map(
        (t) =>
          `| **${t.code}** | ${t.title} (${t.evidenceLevel}) | [Assistir oficial](${t.officialUrl}) |`,
      )
      .join("\n");
    return (
      `**Curadoria Auditada de TED Talks (${axisLabel})**\n\n` +
      `| Código | Palestra & Evidência | Link Oficial |\n` +
      `| :--- | :--- | :--- |\n` +
      `${rows}`
    );
  }

  if (normalized.startsWith("/pratica")) {
    const query = input.replace(/^\/pratica\s*/i, "").trim();
    const practices = searchCanonicalKnowledge({
      query,
      kind: "practice",
      axisNumber,
      limit: 2,
    });
    const picked =
      practices[0] ?? searchCanonicalKnowledge({ kind: "practice", limit: 1 })[0];
    if (picked) {
      return (
        `**Micro-Prática PERMA+V (${axisLabel})**\n\n` +
        `**${picked.title}** — ${picked.subtitle}\n\n` +
        `${picked.summaryPtBr}\n\n` +
        `*Ancoragem científica:* ${picked.citation}` +
        (picked.paaCautionNote ? `\n*Nota PAA:* ${picked.paaCautionNote}` : "")
      );
    }
  }

  // Prefer the rich Curated Knowledge Bank entry for transparent rescue
  const { entry } = matchCuratedKnowledgeAnswer(input, axisPath);
  const parts: string[] = [entry.empathyLead, entry.body];
  if (entry.table && entry.table.headers.length >= 2 && entry.table.rows.length > 0) {
    const head = `| ${entry.table.headers.join(" | ")} |`;
    const sep = `| ${entry.table.headers.map(() => ":---").join(" | ")} |`;
    const bodyRows = entry.table.rows.map((r) => `| ${r.join(" | ")} |`).join("\n");
    parts.push(`${head}\n${sep}\n${bodyRows}`);
  }
  if (entry.learningCard) {
    parts.push(
      `**Micro-prática (${entry.learningCard.duration}):** ${entry.learningCard.practice}`,
    );
  }
  if (entry.citations.length > 0) {
    parts.push(`*Fontes verificadas:* ${entry.citations.join(" · ")}`);
  }

  const grounded = retrieveGroundedContext({
    query: input,
    axisNumber,
    limit: 2,
  });
  if (grounded.mandatoryPaaNotes.length > 0) {
    parts.push(`**Nota científica importante:** ${grounded.mandatoryPaaNotes[0]}`);
  }

  return parts.join("\n\n");
}

function buildInitialGreeting(axisId?: string, moduleMeta?: AxisModuleChatMeta): string {
  const path = resolveAxisWorkspacePath(axisId);
  const axisNum = extractAxisNumberFromPath(path);
  const axisTag = axisNum ? `no **Eixo 0${axisNum}**` : "na **Formação em Ciência da Felicidade**";
  const modLine = moduleMeta?.title
    ? `\n\nEstou acompanhando o módulo **${moduleMeta.title}**${moduleMeta.scientist ? ` (${moduleMeta.scientist})` : ""}.`
    : "";
  return (
    `Olá! Sou a **AlegrIA**, sua mentora científica ${axisTag}, conectada ao conteúdo verificado deste módulo e de toda a formação.${modLine}\n\n` +
    `Escolha um atalho abaixo, selecione o estilo de resposta (**Objetivo**, **Aprofundado** ou **Prático**) ou envie sua dúvida.`
  );
}

export const useAlegriaChat = (
  axisId?: string,
  moduleMeta?: AxisModuleChatMeta,
  depth: CognitiveDepth = "direto",
) => {
  const [messages, setMessages] = useState<AlegriaStreamMsg[]>(() => [
    { role: "assistant", content: buildInitialGreeting(axisId, moduleMeta) },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const messagesRef = useRef<AlegriaStreamMsg[]>(messages);
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const prevAxisRef = useRef<string | undefined>(axisId);
  useEffect(() => {
    if (prevAxisRef.current !== axisId) {
      prevAxisRef.current = axisId;
      setMessages([
        { role: "assistant", content: buildInitialGreeting(axisId, moduleMeta) },
      ]);
    }
  }, [axisId, moduleMeta]);

  const sendMessage = useCallback(
    async (input: string, depthOverride?: CognitiveDepth) => {
      const trimmed = input.trim();
      if (!trimmed) return;

      const activeDepth = depthOverride ?? depth;
      const axisPath = resolveAxisWorkspacePath(axisId);
      const moduleContext = buildModuleContextSummary(axisId, moduleMeta);
      const userMsg: AlegriaStreamMsg = { role: "user", content: trimmed };

      const conversationHistory = [...messagesRef.current, userMsg]
        .slice(-10)
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      setMessages((prev) => [...prev, userMsg]);
      setIsLoading(true);

      let assistantSoFar = "";

      try {
        const resp = await fetch(CHAT_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(await getAlegriaAuthHeaders()),
          },
          body: JSON.stringify({
            pathname: axisPath,
            depth: activeDepth,
            messages: conversationHistory,
            moduleContext,
          }),
        });

        if (!resp.ok || !resp.body) {
          let serverError =
            "A conexão com a IA oscilou neste instante. Exibindo abaixo a orientação verificada do acervo da formação.";
          try {
            const errJson = (await resp.json()) as { error?: string };
            if (errJson?.error) {
              serverError = `${errJson.error} Exibindo abaixo a orientação verificada do acervo da formação.`;
            }
          } catch {
            // Keep default notice
          }
          setMessages((prev) => [
            ...prev,
            {
              role: "assistant",
              content: buildCuratedRescueMarkdown(trimmed, axisPath, moduleMeta),
              apiErrorNotice: serverError,
              retryPrompt: trimmed,
              isCuratedFallback: true,
            },
          ]);
          return;
        }

        const reader = resp.body.getReader();
        const decoder = new TextDecoder();
        let textBuffer = "";
        let streamDone = false;

        while (!streamDone) {
          const { done, value } = await reader.read();
          if (done) break;
          textBuffer += decoder.decode(value, { stream: true });

          let newlineIndex: number;
          while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
            let line = textBuffer.slice(0, newlineIndex);
            textBuffer = textBuffer.slice(newlineIndex + 1);
            if (line.endsWith("\r")) line = line.slice(0, -1);
            if (line.startsWith(":") || line.trim() === "") continue;
            if (!line.startsWith("data: ")) continue;
            const jsonStr = line.slice(6).trim();
            if (jsonStr === "[DONE]") {
              streamDone = true;
              break;
            }
            try {
              const parsed = JSON.parse(jsonStr);
              const content = parsed.choices?.[0]?.delta?.content as string | undefined;
              if (content) {
                assistantSoFar += content;
                setMessages((prev) => {
                  const last = prev[prev.length - 1];
                  if (
                    last?.role === "assistant" &&
                    prev.length > 1 &&
                    prev[prev.length - 2]?.role === "user"
                  ) {
                    return prev.map((m, i) =>
                      i === prev.length - 1 ? { ...m, content: assistantSoFar } : m,
                    );
                  }
                  return [...prev, { role: "assistant", content: assistantSoFar }];
                });
              }
            } catch {
              textBuffer = line + "\n" + textBuffer;
              break;
            }
          }
        }
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: buildCuratedRescueMarkdown(trimmed, axisPath, moduleMeta),
            apiErrorNotice:
              "Instabilidade de conexão ao contatar a mentoria ao vivo. Exibindo abaixo a orientação verificada do acervo da formação.",
            retryPrompt: trimmed,
            isCuratedFallback: true,
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [axisId, moduleMeta, depth],
  );

  return {
    messages,
    sendMessage,
    isLoading,
    setMessages,
    resolvedPath: resolveAxisWorkspacePath(axisId),
  };
};
