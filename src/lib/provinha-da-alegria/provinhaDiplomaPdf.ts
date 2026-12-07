/**
 * Gerador de Diplominha de Prestígio em PDF 300 DPI (A4 Paisagem) e PNG HD
 * Usa o renderizador Pergaminho Guilloché + Prisma Solar para garantir 100% de fidelidade
 * entre o preview ao vivo na tela e o arquivo baixado.
 */

import jsPDF from "jspdf";
import {
  renderDiplomaToCanvas,
  type DiplomaArtworkInput,
} from "./diplomaCanvasRenderer";

export type DiplomaPdfInput = DiplomaArtworkInput;

function buildSafeFileSlug(certificateCode: string, studentName: string): string {
  const codeSlug = certificateCode.toLowerCase().replace(/[^a-z0-9-]/g, "");
  const nameSlug = studentName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 28);
  return nameSlug ? `${nameSlug}-${codeSlug}` : codeSlug || "alegria";
}

export function downloadProvinhaDiplomaPdf(data: DiplomaPdfInput): void {
  const canvas = renderDiplomaToCanvas(data);
  const dataUrl = canvas.toDataURL("image/jpeg", 0.95);

  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  doc.addImage(dataUrl, "JPEG", 0, 0, 297, 210, undefined, "FAST");
  const slug = buildSafeFileSlug(data.certificateCode, data.studentName);
  doc.save(`diplominha-alegria-${slug}.pdf`);
}

export function downloadProvinhaDiplomaPng(data: DiplomaPdfInput): void {
  const canvas = renderDiplomaToCanvas(data);
  const dataUrl = canvas.toDataURL("image/png");
  const slug = buildSafeFileSlug(data.certificateCode, data.studentName);

  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = `diplominha-alegria-${slug}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
