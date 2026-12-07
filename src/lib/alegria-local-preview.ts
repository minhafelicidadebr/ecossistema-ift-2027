import { matchCuratedKnowledgeAnswer } from "@/lib/alegria-knowledge-bank";

/**
 * Prévia local para visitantes sem login: responde com o acervo científico
 * verificado da plataforma, sem chamar a IA (sem custo e sem dados enviados).
 */
export function buildLocalPreview(question: string): string {
  const { entry } = matchCuratedKnowledgeAnswer(question, "/ciencia-do-bem-estar");
  const citations = entry.citations.slice(0, 2).join("; ");
  return [
    `**${entry.shortTitle}**`,
    "",
    entry.empathyLead,
    "",
    entry.body,
    citations ? `\n_Fontes: ${citations}_` : "",
    "",
    "_Esta é uma prévia do acervo verificado. **Entre na sua conta** para conversar com a AlegrIA ao vivo._",
  ]
    .filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""))
    .join("\n");
}
