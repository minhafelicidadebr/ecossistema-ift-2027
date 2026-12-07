import jsPDF from "jspdf";
import {
  AUDIT_METADATA,
  COMMITTEE_DISCIPLINES,
  INFRA_DEEP_DIVES,
  MATURITY_DIMENSIONS,
  ROADMAP_STAGES,
  SAAS_AUDIT_SUPER_PROMPT,
  TOT_BRANCHES,
  TOT_CRITERIA,
  computeBranchWeightedScore,
  computeOverallMaturity,
  getTotalRoadmapWeeks,
} from "@/lib/saas-audit-report";

type RGB = [number, number, number];

const PALETTE = {
  paper: [251, 249, 245] as RGB,
  surface: [255, 255, 255] as RGB,
  surfaceMuted: [243, 239, 231] as RGB,
  border: [218, 210, 198] as RGB,
  ink: [24, 32, 44] as RGB,
  inkSecondary: [71, 85, 105] as RGB,
  inkMuted: [100, 116, 139] as RGB,
  brandOrange: [234, 88, 12] as RGB,
  brandNavy: [30, 58, 138] as RGB,
  emerald: [22, 163, 74] as RGB,
  amber: [217, 119, 6] as RGB,
};

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 16;
const CONTENT_W = PAGE_W - MARGIN * 2;
const FOOTER_Y = 282;

function paintPageBackdrop(doc: jsPDF) {
  doc.setFillColor(...PALETTE.paper);
  doc.rect(0, 0, PAGE_W, PAGE_H, "F");
}

function drawRunningHeader(doc: jsPDF, sectionLabel: string) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...PALETTE.brandOrange);
  doc.text("MINHA FELICIDADE · DOSSIÊ PÓS-IMPLEMENTAÇÃO SAAS (ToT)", MARGIN, 12);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(...PALETTE.inkMuted);
  doc.text(sectionLabel.toUpperCase(), PAGE_W - MARGIN, 12, { align: "right" });

  doc.setDrawColor(...PALETTE.border);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, 15, PAGE_W - MARGIN, 15);
}

function drawFootersOnAllPages(doc: jsPDF) {
  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page++) {
    doc.setPage(page);
    doc.setDrawColor(...PALETTE.border);
    doc.setLineWidth(0.3);
    doc.line(MARGIN, FOOTER_Y - 4, PAGE_W - MARGIN, FOOTER_Y - 4);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...PALETTE.inkMuted);
    doc.text(
      "Instituto Felicidade Para Todos · Dossiê Pós-Implementação · Pronto para Banca Multidisciplinar",
      MARGIN,
      FOOTER_Y + 1,
    );
    doc.text(`Página ${page} de ${totalPages}`, PAGE_W - MARGIN, FOOTER_Y + 1, {
      align: "right",
    });
  }
}

function ensureSpace(doc: jsPDF, currentY: number, requiredHeight: number, sectionLabel: string): number {
  if (currentY + requiredHeight <= FOOTER_Y - 8) {
    return currentY;
  }
  doc.addPage();
  paintPageBackdrop(doc);
  drawRunningHeader(doc, sectionLabel);
  return 23;
}

function drawSectionHeading(doc: jsPDF, y: number, kicker: string, title: string): number {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...PALETTE.brandOrange);
  doc.text(kicker.toUpperCase(), MARGIN, y);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(...PALETTE.ink);
  doc.text(title, MARGIN, y + 6.5);

  doc.setDrawColor(...PALETTE.border);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, y + 9.5, PAGE_W - MARGIN, y + 9.5);
  return y + 14.5;
}

function drawMaturityBar(
  doc: jsPDF,
  x: number,
  y: number,
  width: number,
  baseline: number,
  current: number,
  max = 5,
) {
  doc.setFillColor(...PALETTE.surfaceMuted);
  doc.roundedRect(x, y, width, 3.8, 1.5, 1.5, "F");

  const currentRatio = Math.max(0, Math.min(1, current / max));
  doc.setFillColor(...PALETTE.brandOrange);
  doc.roundedRect(x, y, Math.max(4, width * currentRatio), 3.8, 1.5, 1.5, "F");

  const baseRatio = Math.max(0, Math.min(1, baseline / max));
  doc.setFillColor(...PALETTE.brandNavy);
  doc.roundedRect(x, y, Math.max(3, width * baseRatio), 3.8, 1.5, 1.5, "F");
}

/**
 * Gera o dossiê executivo multipáginas pós-implementação em PDF,
 * comparando baseline (Onda 3) vs estado implementado no código-fonte,
 * com matriz ToT, banco Lovable/Supabase, Mercado Pago recorrente,
 * cronograma com Ciência da Aprendizagem e Super Prompt de avaliação do comitê.
 */
export function generateSaasAuditReportPDF(generatedDate?: string): jsPDF {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const dateLabel =
    generatedDate ??
    new Date().toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

  const maturitySummary = computeOverallMaturity(MATURITY_DIMENSIONS);
  const totalWeeks = getTotalRoadmapWeeks(ROADMAP_STAGES);

  // =========================================================================
  // PÁGINA 1 — CAPA EDITORIAL, RESUMO PÓS-IMPLEMENTAÇÃO & MATRIZ ToT
  // =========================================================================
  paintPageBackdrop(doc);

  doc.setFillColor(...PALETTE.ink);
  doc.rect(0, 0, PAGE_W, 56, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...PALETTE.brandOrange);
  doc.text("INSTITUTO FELICIDADE PARA TODOS · DOSSIÊ PÓS-IMPLEMENTAÇÃO SAAS", MARGIN, 16);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(19.5);
  doc.setTextColor(255, 255, 255);
  doc.text("Auditoria Sistêmica & Evolução Padrão Unicórnio", MARGIN, 29);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(203, 213, 225);
  doc.text(
    "Evidências de Implementação (PWA App Store, Cmd+K, Mercado Pago Recorrente, Migration #56 e IA Adaptativa N >= 5)",
    MARGIN,
    38,
    { maxWidth: CONTENT_W },
  );

  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    `Emitido em ${dateLabel} · Estado: ${AUDIT_METADATA.baselineVersion}`,
    MARGIN,
    49,
  );

  let y = 65;

  // Status de prontidão para o comitê
  doc.setFillColor(...PALETTE.surfaceMuted);
  doc.setDrawColor(...PALETTE.emerald);
  doc.setLineWidth(0.5);
  doc.roundedRect(MARGIN, y, CONTENT_W, 15, 2, 2, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...PALETTE.emerald);
  doc.text("IMPLEMENTAÇÃO CONCLUÍDA NO CÓDIGO · PRONTO PARA AVALIAÇÃO DO COMITÊ", MARGIN + 4, y + 6);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...PALETTE.inkSecondary);
  doc.text(
    "Todas as 4 ondas foram entregues no código-fonte com testes automatizados e validação multi-tela. Restam apenas ações externas de produção.",
    MARGIN + 4,
    y + 11.5,
    { maxWidth: CONTENT_W - 8 },
  );
  y += 22;

  // 4 Indicadores-chave
  const statW = (CONTENT_W - 9) / 4;
  const stats = [
    { label: "Baseline Anterior", value: `${maturitySummary.baselineAverage.toFixed(2)} / 5.0` },
    { label: "Implementado Agora", value: `${maturitySummary.currentAverage.toFixed(2)} / 5.0` },
    { label: "Evolução Real", value: `+${maturitySummary.gainedPoints.toFixed(2)} pts` },
    { label: "Cronograma Executado", value: `${totalWeeks} sem · 4 ondas` },
  ];

  stats.forEach((stat, idx) => {
    const x = MARGIN + idx * (statW + 3);
    doc.setFillColor(...PALETTE.surface);
    doc.setDrawColor(...PALETTE.border);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y, statW, 20, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...(idx === 1 || idx === 2 ? PALETTE.brandOrange : PALETTE.ink));
    doc.text(stat.value, x + 4, y + 10);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...PALETTE.inkMuted);
    doc.text(stat.label, x + 4, y + 16);
  });
  y += 28;

  // Matriz Tree of Thoughts (ToT)
  y = drawSectionHeading(
    doc,
    y,
    "01 · Decisão Estratégica Executada",
    "Método Árvore de Pensamentos (Tree of Thoughts — ToT)",
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...PALETTE.inkSecondary);
  const criteriaSummary = TOT_CRITERIA.map((c) => `${c.label} (${c.weightPercent}%)`).join(" · ");
  const criteriaLines = doc.splitTextToSize(`Critérios ponderados: ${criteriaSummary}`, CONTENT_W);
  doc.text(criteriaLines, MARGIN, y);
  y += criteriaLines.length * 4.2 + 4;

  TOT_BRANCHES.forEach((branch) => {
    const weighted = computeBranchWeightedScore(branch);
    const summaryLines = doc.splitTextToSize(branch.summary, CONTENT_W - 10);
    const verdictLines = doc.splitTextToSize(`Veredito: ${branch.verdict}`, CONTENT_W - 10);
    const boxH = 14 + summaryLines.length * 3.8 + verdictLines.length * 3.8;

    y = ensureSpace(doc, y, boxH + 4, "Decisão Estratégica ToT");

    doc.setFillColor(...(branch.recommended ? PALETTE.surface : PALETTE.surfaceMuted));
    doc.setDrawColor(...(branch.recommended ? PALETTE.brandOrange : PALETTE.border));
    doc.setLineWidth(branch.recommended ? 0.6 : 0.3);
    doc.roundedRect(MARGIN, y, CONTENT_W, boxH, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...(branch.recommended ? PALETTE.brandOrange : PALETTE.inkSecondary));
    doc.text(`${branch.code} — ${branch.title}`, MARGIN + 4, y + 6);

    doc.setTextColor(...PALETTE.ink);
    doc.text(`Nota ponderada: ${weighted.toFixed(2)} / 5.0`, PAGE_W - MARGIN - 4, y + 6, {
      align: "right",
    });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(summaryLines, MARGIN + 4, y + 11.5);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...PALETTE.ink);
    doc.text(verdictLines, MARGIN + 4, y + 12.5 + summaryLines.length * 3.8);

    y += boxH + 4;
  });

  // =========================================================================
  // PÁGINA 2 — MATRIZ DE MATURIDADE (ANTES vs IMPLEMENTADO vs META)
  // =========================================================================
  doc.addPage();
  paintPageBackdrop(doc);
  drawRunningHeader(doc, "Evolução nas 6 Dimensões");
  y = 24;

  y = drawSectionHeading(
    doc,
    y,
    "02 · Evolução Comprovada",
    "Baseline Anterior vs. Implementado Agora (6 Dimensões · Escala 1.0 a 5.0)",
  );

  MATURITY_DIMENSIONS.forEach((dim) => {
    const evText = `Entregue no código: ${dim.codebaseEvidence.slice(0, 2).join(" ")}`;
    const gapText = `Pré-produção externa: ${dim.criticalGaps[0]}`;
    const evLines = doc.splitTextToSize(evText, CONTENT_W - 8);
    const gapLines = doc.splitTextToSize(gapText, CONTENT_W - 8);
    const cardH = 19 + evLines.length * 3.6 + gapLines.length * 3.6;

    y = ensureSpace(doc, y, cardH + 4, "Evolução nas 6 Dimensões");

    doc.setFillColor(...PALETTE.surface);
    doc.setDrawColor(...PALETTE.border);
    doc.setLineWidth(0.3);
    doc.roundedRect(MARGIN, y, CONTENT_W, cardH, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...PALETTE.ink);
    doc.text(`${dim.code} · ${dim.title}`, MARGIN + 4, y + 6.5);

    doc.setFontSize(8.5);
    doc.setTextColor(...PALETTE.brandOrange);
    doc.text(
      `Antes ${dim.baselineLevel.toFixed(1)} -> Agora ${dim.currentLevel.toFixed(1)} / ${dim.targetLevel.toFixed(1)}`,
      PAGE_W - MARGIN - 4,
      y + 6.5,
      { align: "right" },
    );

    drawMaturityBar(
      doc,
      MARGIN + 4,
      y + 9.5,
      CONTENT_W - 8,
      dim.baselineLevel,
      dim.currentLevel,
      dim.targetLevel,
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(evLines, MARGIN + 4, y + 17);

    doc.setTextColor(...PALETTE.brandNavy);
    doc.text(gapLines, MARGIN + 4, y + 18 + evLines.length * 3.6);

    y += cardH + 4;
  });

  // =========================================================================
  // PÁGINA 3 — INFRAESTRUTURA (LOVABLE/SUPABASE & MERCADO PAGO) + COMITÊ
  // =========================================================================
  doc.addPage();
  paintPageBackdrop(doc);
  drawRunningHeader(doc, "Infraestrutura & Comitê");
  y = 24;

  y = drawSectionHeading(
    doc,
    y,
    "03 · Infraestrutura para Redes Escolares",
    "Auditoria Pós-Implementação: Lovable/Supabase & Mercado Pago",
  );

  INFRA_DEEP_DIVES.forEach((infra) => {
    y = ensureSpace(doc, y, 56, "Infraestrutura & Comitê");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...PALETTE.ink);
    doc.text(infra.title, MARGIN, y);

    doc.setFontSize(8.5);
    doc.setTextColor(...PALETTE.brandOrange);
    doc.text(
      `Antes ${infra.baselineMaturity.toFixed(1)} -> Agora ${infra.currentMaturity.toFixed(1)} / ${infra.targetMaturity.toFixed(1)}`,
      PAGE_W - MARGIN,
      y,
      { align: "right" },
    );
    y += 5;

    const colW = (CONTENT_W - 4) / 2;
    const leftItems = infra.verifiedStrengths.map((i) => `• ${i.area}: ${i.detail}`);
    const rightItems = infra.requiredUpgrades.map((i) => `• ${i.area}: ${i.detail}`);

    const leftLines = leftItems.flatMap((t) => doc.splitTextToSize(t, colW - 6));
    const rightLines = rightItems.flatMap((t) => doc.splitTextToSize(t, colW - 6));
    const blockH = Math.max(leftLines.length, rightLines.length) * 3.5 + 12;

    y = ensureSpace(doc, y, blockH + 6, "Infraestrutura & Comitê");

    doc.setFillColor(...PALETTE.surface);
    doc.setDrawColor(...PALETTE.border);
    doc.roundedRect(MARGIN, y, colW, blockH, 2, 2, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.setTextColor(...PALETTE.emerald);
    doc.text("IMPLEMENTADO E VERIFICADO", MARGIN + 3, y + 6);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.4);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(leftLines, MARGIN + 3, y + 11);

    const rightX = MARGIN + colW + 4;
    doc.setFillColor(...PALETTE.surfaceMuted);
    doc.setDrawColor(...PALETTE.border);
    doc.roundedRect(rightX, y, colW, blockH, 2, 2, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.setTextColor(...PALETTE.amber);
    doc.text("AMBIENTE EXTERNO / PRÉ-PRODUÇÃO", rightX + 3, y + 6);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.4);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(rightLines, rightX + 3, y + 11);

    y += blockH + 8;
  });

  y = ensureSpace(doc, y, 40, "Infraestrutura & Comitê");
  y = drawSectionHeading(
    doc,
    y,
    "04 · Banca de Qualidade",
    "Rubrica do Super Comitê Multidisciplinar (7 Especialidades)",
  );

  COMMITTEE_DISCIPLINES.forEach((disc) => {
    const focusLines = doc.splitTextToSize(
      `${disc.focus} | Critério: ${disc.auditQuestions[0]}`,
      CONTENT_W - 8,
    );
    const itemH = 9 + focusLines.length * 3.5;
    y = ensureSpace(doc, y, itemH + 3, "Infraestrutura & Comitê");

    doc.setFillColor(...PALETTE.surface);
    doc.setDrawColor(...PALETTE.border);
    doc.roundedRect(MARGIN, y, CONTENT_W, itemH, 1.5, 1.5, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    doc.setTextColor(...PALETTE.ink);
    doc.text(disc.area, MARGIN + 3.5, y + 5.2);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(focusLines, MARGIN + 3.5, y + 9.5);

    y += itemH + 2.8;
  });

  // =========================================================================
  // PÁGINA 4 — ETAPAS EXECUTADAS COM CIÊNCIA DA APRENDIZAGEM
  // =========================================================================
  doc.addPage();
  paintPageBackdrop(doc);
  drawRunningHeader(doc, "Etapas Executadas");
  y = 24;

  y = drawSectionHeading(
    doc,
    y,
    "05 · Ciência da Aprendizagem Aplicada",
    `Registro de Execução das 4 Etapas (${totalWeeks} Semanas)`,
  );

  ROADMAP_STAGES.forEach((stage) => {
    const rationaleLines = doc.splitTextToSize(
      `Princípio (${stage.learningSciencePrinciple}): ${stage.learningScienceRationale}`,
      CONTENT_W - 8,
    );
    const delivLines = stage.deliverables.flatMap((d) =>
      doc.splitTextToSize(`• ${d}`, CONTENT_W - 8),
    );
    const gateLines = doc.splitTextToSize(`Gate verificado: ${stage.verificationGate}`, CONTENT_W - 8);

    const cardH =
      15 +
      rationaleLines.length * 3.6 +
      delivLines.length * 3.6 +
      gateLines.length * 3.6 +
      6;

    y = ensureSpace(doc, y, cardH + 5, "Etapas Executadas");

    doc.setFillColor(...PALETTE.surface);
    doc.setDrawColor(...PALETTE.border);
    doc.roundedRect(MARGIN, y, CONTENT_W, cardH, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...PALETTE.ink);
    doc.text(`${stage.phaseCode} · ${stage.title}`, MARGIN + 4, y + 6.5);

    doc.setFontSize(8.5);
    doc.setTextColor(...PALETTE.emerald);
    doc.text(
      stage.status === "implementado_no_codigo" ? "IMPLEMENTADO" : "PRONTO P/ COMITÊ",
      PAGE_W - MARGIN - 4,
      y + 6.5,
      { align: "right" },
    );

    let cy = y + 12;
    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.8);
    doc.setTextColor(...PALETTE.brandNavy);
    doc.text(rationaleLines, MARGIN + 4, cy);
    cy += rationaleLines.length * 3.6 + 2;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.7);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(delivLines, MARGIN + 4, cy);
    cy += delivLines.length * 3.6 + 2;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.6);
    doc.setTextColor(...PALETTE.emerald);
    doc.text(gateLines, MARGIN + 4, cy);

    y += cardH + 5;
  });

  // =========================================================================
  // PÁGINA 5+ — ANEXO INTEGRAL: SUPER PROMPT DE AVALIAÇÃO PÓS-IMPLEMENTAÇÃO
  // =========================================================================
  doc.addPage();
  paintPageBackdrop(doc);
  drawRunningHeader(doc, "Anexo · Super Prompt (ToT)");
  y = 24;

  y = drawSectionHeading(
    doc,
    y,
    "06 · Anexo para Submissão ao Comitê e Outras IAs",
    "Super Prompt Sistêmico de Avaliação Pós-Implementação (ToT)",
  );

  const promptParagraphs = SAAS_AUDIT_SUPER_PROMPT.split("\n");
  promptParagraphs.forEach((paragraph) => {
    const wrapped = paragraph.trim() === "" ? [""] : doc.splitTextToSize(paragraph, CONTENT_W);
    const needed = Math.max(3.6, wrapped.length * 3.6);
    y = ensureSpace(doc, y, needed + 1, "Anexo · Super Prompt (ToT)");
    doc.setFont("courier", "normal");
    doc.setFontSize(7.6);
    doc.setTextColor(...PALETTE.ink);
    if (wrapped[0] !== "") {
      doc.text(wrapped, MARGIN, y);
    }
    y += needed;
  });

  drawFootersOnAllPages(doc);
  return doc;
}

export function downloadSaasAuditPDF(): string {
  const filename = "minha-felicidade-auditoria-saas-tot.pdf";
  const doc = generateSaasAuditReportPDF();
  doc.save(filename);
  return filename;
}
