import jsPDF from "jspdf";
import {
  CONVERGENCE_MATRIX,
  DRIVER_FRAMEWORK,
  FOUR_PILLARS_CATALOG,
  INSTITUTO_AUDIT_META,
  IVO_DIMENSIONS,
  REGULATORY_PILLARS,
  SEGMENTS_CATALOG,
  SITE_AREAS_AUDIT,
  TOCTECH_KNOWLEDGE_TREE,
  TOCTECH_SUPER_PROMPT,
  TOC_FOCUSING_STEPS,
  VERIFIED_SCALE_METRICS,
  VITALOS_FOUR_LENSES,
} from "@/data/institutoToctechAuditData";

type RGB = [number, number, number];

const PALETTE = {
  paper: [250, 247, 242] as RGB,
  surface: [255, 255, 255] as RGB,
  surfaceMuted: [243, 238, 229] as RGB,
  border: [222, 214, 200] as RGB,
  ink: [22, 32, 51] as RGB,
  inkSecondary: [68, 82, 102] as RGB,
  inkMuted: [106, 119, 138] as RGB,
  teal: [15, 118, 110] as RGB,
  amber: [180, 83, 9] as RGB,
  navy: [28, 49, 94] as RGB,
  emerald: [5, 150, 105] as RGB,
  rose: [185, 28, 28] as RGB,
};

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 16;
const CONTENT_W = PAGE_W - MARGIN * 2;
const FOOTER_Y = 283;

function paintBackdrop(doc: jsPDF) {
  doc.setFillColor(...PALETTE.paper);
  doc.rect(0, 0, PAGE_W, PAGE_H, "F");
}

function drawRunningHeader(doc: jsPDF, sectionLabel: string) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...PALETTE.teal);
  doc.text("INSTITUTO FELICIDADE PARA TODOS · ESTUDO SISTÊMICO TOCTECH", MARGIN, 12);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(...PALETTE.inkMuted);
  doc.text(sectionLabel.toUpperCase(), PAGE_W - MARGIN, 12, { align: "right" });

  doc.setDrawColor(...PALETTE.border);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, 15, PAGE_W - MARGIN, 15);
}

function drawFooters(doc: jsPDF) {
  const total = doc.getNumberOfPages();
  for (let p = 1; p <= total; p++) {
    doc.setPage(p);
    doc.setDrawColor(...PALETTE.border);
    doc.setLineWidth(0.3);
    doc.line(MARGIN, FOOTER_Y - 4, PAGE_W - MARGIN, FOOTER_Y - 4);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.3);
    doc.setTextColor(...PALETTE.inkMuted);
    doc.text(
      "Auditoria de felicidadeparatodos.com.br · Modelo Árvore de Conhecimento TOCTECH (TOGAF · TOC · Tech)",
      MARGIN,
      FOOTER_Y + 1,
    );
    doc.text(`Página ${p} de ${total}`, PAGE_W - MARGIN, FOOTER_Y + 1, { align: "right" });
  }
}

function ensureSpace(doc: jsPDF, y: number, needed: number, sectionLabel: string): number {
  if (y + needed <= FOOTER_Y - 8) return y;
  doc.addPage();
  paintBackdrop(doc);
  drawRunningHeader(doc, sectionLabel);
  return 23;
}

function drawSectionHeading(doc: jsPDF, y: number, kicker: string, title: string): number {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...PALETTE.teal);
  doc.text(kicker.toUpperCase(), MARGIN, y);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13.5);
  doc.setTextColor(...PALETTE.ink);
  const titleLines = doc.splitTextToSize(title, CONTENT_W);
  doc.text(titleLines, MARGIN, y + 6);

  const ruleY = y + 6 + titleLines.length * 5.2;
  doc.setDrawColor(...PALETTE.border);
  doc.setLineWidth(0.35);
  doc.line(MARGIN, ruleY, PAGE_W - MARGIN, ruleY);
  return ruleY + 5.5;
}

function drawCalloutBox(
  doc: jsPDF,
  y: number,
  kicker: string,
  body: string,
  accent: RGB,
  sectionLabel: string,
): number {
  const bodyLines = doc.splitTextToSize(body, CONTENT_W - 10);
  const boxH = 12 + bodyLines.length * 3.8;
  y = ensureSpace(doc, y, boxH + 4, sectionLabel);

  doc.setFillColor(...PALETTE.surfaceMuted);
  doc.setDrawColor(...accent);
  doc.setLineWidth(0.45);
  doc.roundedRect(MARGIN, y, CONTENT_W, boxH, 2, 2, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...accent);
  doc.text(kicker.toUpperCase(), MARGIN + 4.5, y + 6);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.setTextColor(...PALETTE.inkSecondary);
  doc.text(bodyLines, MARGIN + 4.5, y + 11.2);

  return y + boxH + 5;
}

export function generateInstitutoToctechPdf(generatedDate?: string): jsPDF {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const dateLabel =
    generatedDate ??
    new Date().toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

  // =========================================================================
  // PÁGINA 1 — CAPA EDITORIAL, SÍNTESE EXECUTIVA & ESCALA VERIFICADA
  // =========================================================================
  paintBackdrop(doc);

  doc.setFillColor(...PALETTE.ink);
  doc.rect(0, 0, PAGE_W, 64, "F");

  // Fine accent rule at top of cover
  doc.setFillColor(...PALETTE.teal);
  doc.rect(0, 0, PAGE_W, 2.2, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(94, 234, 212);
  doc.text("ESTUDO SISTÊMICO · AUDITORIA INTEGRAL · ÁRVORE DE CONHECIMENTO TOCTECH", MARGIN, 15);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text("Instituto Felicidade para Todos", MARGIN, 28);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(218, 226, 236);
  const subLines = doc.splitTextToSize(
    "Análise arquitetural completa de felicidadeparatodos.com.br (rotas, abas, janelas, frameworks e governança) + Blueprint de Convergência para a Nova Linha Oficial do Aplicativo",
    CONTENT_W,
  );
  doc.text(subLines, MARGIN, 36.5);

  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    `Emitido em ${dateLabel} · Fonte auditada: ${INSTITUTO_AUDIT_META.auditedUrl} · Sede: Impact HUB Brasília/DF`,
    MARGIN,
    56.5,
  );

  let y = 73;

  // Institutional Mission & Scope
  y = drawCalloutBox(
    doc,
    y,
    "Missão Institucional Verificada",
    `${INSTITUTO_AUDIT_META.mission} — ${INSTITUTO_AUDIT_META.auditScopeSummary}`,
    PALETTE.teal,
    "Síntese Executiva",
  );

  // 4 Verified Scale KPIs
  const statW = (CONTENT_W - 9) / 4;
  VERIFIED_SCALE_METRICS.forEach((m, idx) => {
    const x = MARGIN + idx * (statW + 3);
    doc.setFillColor(...PALETTE.surface);
    doc.setDrawColor(...PALETTE.border);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y, statW, 24, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13.5);
    doc.setTextColor(...(idx % 2 === 0 ? PALETTE.teal : PALETTE.amber));
    doc.text(m.value, x + 3.5, y + 9.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.1);
    doc.setTextColor(...PALETTE.inkSecondary);
    const labelLines = doc.splitTextToSize(m.label, statW - 7);
    doc.text(labelLines, x + 3.5, y + 14.8);
  });
  y += 30;

  // Methodology & Table of Contents
  y = drawSectionHeading(
    doc,
    y,
    "01 · Entendimento Executivo & Método TOCTECH",
    "Como este estudo decodifica o Instituto Felicidade para Todos",
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.4);
  doc.setTextColor(...PALETTE.inkSecondary);
  const methodLines = doc.splitTextToSize(INSTITUTO_AUDIT_META.methodologyNote, CONTENT_W);
  doc.text(methodLines, MARGIN, y);
  y += methodLines.length * 4 + 5;

  // Executive Synthesis Summary Box
  const synthesisBullets = [
    "1. Tese Central: O Instituto posiciona a felicidade não como evento motivacional, mas como infraestrutura científica de governança para empresas, governos, escolas, cidades e comunidades.",
    "2. Motor Operacional: Opera o Sistema Operacional VitalOS™ (4 dimensões IVO × 4 lentes trimestrais COPSOQ III, FIB-T, PERMA+V, VIA-T + Q5 Relatório Global ESG) e o Sistema ESG 9.17 (9 Domínios FIB × 17 ODS).",
    "3. Escada de 4 Pilares × 12 Soluções: Mensurar (Raio-X, Pulso, Mapa), Educar (Academia FPT, Escola de Liderança, Trilhas), Transformar (Virada 90 Dias, Cultura, Comunidade Viva) e Evoluir (Painel, Relatório, Selo FPT).",
    "4. Gargalo-Mãe (TOC): O site atual explica bem a tese, mas funciona como vitrine de formulário desconectada dos aplicativos vivos já construídos neste repositório (Playbook NR-1, Curso 7 Eixos, Minha Felicidade, Brasília/Cidades).",
    "5. Recomendação Direta: Unificar a marca-mãe e transformar esta plataforma na Linha Oficial do Instituto, conectando cada pilar e segmento a demonstrações científicas reais em 1 clique.",
  ];

  const synthLines = synthesisBullets.flatMap((b) => doc.splitTextToSize(b, CONTENT_W - 9));
  const synthH = 10 + synthLines.length * 3.8;
  y = ensureSpace(doc, y, synthH + 4, "Síntese Executiva");

  doc.setFillColor(...PALETTE.surface);
  doc.setDrawColor(...PALETTE.border);
  doc.setLineWidth(0.3);
  doc.roundedRect(MARGIN, y, CONTENT_W, synthH, 2, 2, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.2);
  doc.setTextColor(...PALETTE.ink);
  doc.text("5 CONCLUSÕES CENTRAIS DA AUDITORIA", MARGIN + 4.5, y + 6);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...PALETTE.inkSecondary);
  doc.text(synthLines, MARGIN + 4.5, y + 11.2);
  y += synthH + 6;

  // Institutional Data Strip
  y = ensureSpace(doc, y, 18, "Síntese Executiva");
  doc.setFillColor(...PALETTE.surfaceMuted);
  doc.setDrawColor(...PALETTE.border);
  doc.roundedRect(MARGIN, y, CONTENT_W, 15, 2, 2, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...PALETTE.ink);
  doc.text("FICHA INSTITUCIONAL VERIFICADA", MARGIN + 4, y + 5.5);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.4);
  doc.setTextColor(...PALETTE.inkSecondary);
  doc.text(
    `Sede: ${INSTITUTO_AUDIT_META.headquarters} · Tel: ${INSTITUTO_AUDIT_META.phone} · ${INSTITUTO_AUDIT_META.instagram}`,
    MARGIN + 4,
    y + 10.5,
    { maxWidth: CONTENT_W - 8 },
  );

  // =========================================================================
  // PÁGINA 2 — AUDITORIA SISTÊMICA DAS 6 MACROÁREAS (ROTAS, ABAS & JANELAS)
  // =========================================================================
  doc.addPage();
  paintBackdrop(doc);
  drawRunningHeader(doc, "Auditoria Sistêmica por Área");
  y = 23;

  y = drawSectionHeading(
    doc,
    y,
    "02 · Auditoria Forense de Rotas, Abas, Subpáginas e Janelas",
    "Diagnóstico Integral das 6 Macroáreas de felicidadeparatodos.com.br",
  );

  SITE_AREAS_AUDIT.forEach((area) => {
    const routesText = `Rotas & janelas: ${area.routesAndWindows.join(" | ")}`;
    const routeLines = doc.splitTextToSize(routesText, CONTENT_W - 9);
    const sumLines = doc.splitTextToSize(area.summary, CONTENT_W - 9);
    const strLines = area.verifiedStrengths.flatMap((s) =>
      doc.splitTextToSize(`+ ${s}`, CONTENT_W - 9),
    );
    const gapLines = area.auditFindings.flatMap((f) =>
      doc.splitTextToSize(`! ${f}`, CONTENT_W - 9),
    );

    const cardH =
      15 +
      routeLines.length * 3.4 +
      sumLines.length * 3.5 +
      strLines.length * 3.4 +
      gapLines.length * 3.4 +
      9;

    y = ensureSpace(doc, y, cardH + 4, "Auditoria Sistêmica por Área");

    doc.setFillColor(...PALETTE.surface);
    doc.setDrawColor(...PALETTE.border);
    doc.setLineWidth(0.3);
    doc.roundedRect(MARGIN, y, CONTENT_W, cardH, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(...PALETTE.ink);
    doc.text(`${area.code} · ${area.area}`, MARGIN + 4.5, y + 6.2);

    const statusColor =
      area.maturityLabel === "Sólido"
        ? PALETTE.emerald
        : area.maturityLabel === "Em Consolidação"
          ? PALETTE.amber
          : PALETTE.rose;
    doc.setFontSize(7.8);
    doc.setTextColor(...statusColor);
    doc.text(area.maturityLabel.toUpperCase(), PAGE_W - MARGIN - 4.5, y + 6.2, { align: "right" });

    let cy = y + 11;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.2);
    doc.setTextColor(...PALETTE.teal);
    doc.text(routeLines, MARGIN + 4.5, cy);
    cy += routeLines.length * 3.4 + 2;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.7);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(sumLines, MARGIN + 4.5, cy);
    cy += sumLines.length * 3.5 + 2.2;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.4);
    doc.setTextColor(...PALETTE.emerald);
    doc.text(strLines, MARGIN + 4.5, cy);
    cy += strLines.length * 3.4 + 2;

    doc.setTextColor(...PALETTE.amber);
    doc.text(gapLines, MARGIN + 4.5, cy);

    y += cardH + 4;
  });

  // =========================================================================
  // PÁGINA 3/4 — PORTFÓLIO DE 4 PILARES × 12 SOLUÇÕES & 8 SEGMENTOS
  // =========================================================================
  doc.addPage();
  paintBackdrop(doc);
  drawRunningHeader(doc, "Portfólio & Segmentos");
  y = 23;

  y = drawSectionHeading(
    doc,
    y,
    "03 · Arquitetura de Serviços",
    "Os 4 Pilares da Jornada FPT e suas 12 Soluções Auditadas",
  );

  FOUR_PILLARS_CATALOG.forEach((pillar) => {
    const descLines = doc.splitTextToSize(pillar.description, CONTENT_W - 9);
    const solLines = pillar.solutions.flatMap((s) =>
      doc.splitTextToSize(`• ${s.title} (${s.slug}): ${s.subtitle}`, CONTENT_W - 9),
    );
    const boxH = 14 + descLines.length * 3.5 + solLines.length * 3.6 + 4;

    y = ensureSpace(doc, y, boxH + 4, "Portfólio & Segmentos");

    doc.setFillColor(...PALETTE.surface);
    doc.setDrawColor(...PALETTE.border);
    doc.roundedRect(MARGIN, y, CONTENT_W, boxH, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...PALETTE.teal);
    doc.text(`PILAR ${pillar.number} · ${pillar.title.toUpperCase()}`, MARGIN + 4.5, y + 6.5);

    doc.setFontSize(8);
    doc.setTextColor(...PALETTE.inkMuted);
    doc.text(pillar.subtitle, PAGE_W - MARGIN - 4.5, y + 6.5, { align: "right" });

    let cy = y + 11.5;
    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.7);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(descLines, MARGIN + 4.5, cy);
    cy += descLines.length * 3.5 + 2.5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.7);
    doc.setTextColor(...PALETTE.ink);
    doc.text(solLines, MARGIN + 4.5, cy);

    y += boxH + 4;
  });

  y = ensureSpace(doc, y, 42, "Portfólio & Segmentos");
  y = drawSectionHeading(
    doc,
    y,
    "04 · Verticais de Mercado",
    "Os 8 Segmentos de Atuação Mapeados (/segmentos/:slug)",
  );

  const colW = (CONTENT_W - 4) / 2;
  for (let i = 0; i < SEGMENTS_CATALOG.length; i += 2) {
    const left = SEGMENTS_CATALOG[i];
    const right = SEGMENTS_CATALOG[i + 1];
    const lLines = doc.splitTextToSize(left.focus, colW - 7);
    const rLines = right ? doc.splitTextToSize(right.focus, colW - 7) : [];
    const rowH = Math.max(lLines.length, rLines.length) * 3.4 + 12;

    y = ensureSpace(doc, y, rowH + 3, "Portfólio & Segmentos");

    [left, right].forEach((seg, idx) => {
      if (!seg) return;
      const x = MARGIN + idx * (colW + 4);
      doc.setFillColor(...PALETTE.surface);
      doc.setDrawColor(...PALETTE.border);
      doc.roundedRect(x, y, colW, rowH, 1.8, 1.8, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.4);
      doc.setTextColor(...PALETTE.ink);
      doc.text(`${seg.title}`, x + 3.5, y + 5.5);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.9);
      doc.setTextColor(...PALETTE.teal);
      doc.text(seg.slug, x + colW - 3.5, y + 5.5, { align: "right" });

      doc.setFontSize(7.4);
      doc.setTextColor(...PALETTE.inkSecondary);
      doc.text(idx === 0 ? lLines : rLines, x + 3.5, y + 10);
    });

    y += rowH + 3;
  }

  // =========================================================================
  // PÁGINA 5 — NÚCLEO CIENTÍFICO (VitalOS 4×4×4+Q5, DRIVER, ESG 9.17) & LEIS
  // =========================================================================
  doc.addPage();
  paintBackdrop(doc);
  drawRunningHeader(doc, "Núcleo Científico & Regulatório");
  y = 23;

  y = drawSectionHeading(
    doc,
    y,
    "05 · Arquitetura Científica & Compliance",
    "Sistema Operacional VitalOS™ (4×4×4 + Q5), Taxonomia DRIVER e 4 Marcos Legais",
  );

  // IVO 4 Dimensions strip
  const ivoW = (CONTENT_W - 9) / 4;
  IVO_DIMENSIONS.forEach((dim, idx) => {
    const x = MARGIN + idx * (ivoW + 3);
    doc.setFillColor(...PALETTE.surfaceMuted);
    doc.setDrawColor(...PALETTE.border);
    doc.roundedRect(x, y, ivoW, 24, 1.8, 1.8, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...PALETTE.teal);
    doc.text(`IVO · ${dim.code}`, x + 3, y + 6);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(doc.splitTextToSize(dim.desc, ivoW - 6), x + 3, y + 10.8);
  });
  y += 29;

  // 4 Quarterly Scientific Lenses
  VITALOS_FOUR_LENSES.forEach((lens) => {
    const roleLines = doc.splitTextToSize(`${lens.role} ${lens.regulatoryLink}`, CONTENT_W - 9);
    const h = 11 + roleLines.length * 3.5;
    y = ensureSpace(doc, y, h + 3, "Núcleo Científico & Regulatório");

    doc.setFillColor(...PALETTE.surface);
    doc.setDrawColor(...PALETTE.border);
    doc.roundedRect(MARGIN, y, CONTENT_W, h, 1.8, 1.8, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...PALETTE.ink);
    doc.text(`${lens.quarter} — ${lens.code}: ${lens.title}`, MARGIN + 4, y + 5.8);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(roleLines, MARGIN + 4, y + 10.3);

    y += h + 3;
  });

  // Oxford DRIVER Taxonomy
  y = ensureSpace(doc, y, 36, "Núcleo Científico & Regulatório");
  y += 2;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...PALETTE.navy);
  doc.text("Taxonomia DRIVER (University of Oxford · Work Wellbeing Playbook 2.0)", MARGIN, y);
  y += 5;

  DRIVER_FRAMEWORK.forEach((d) => {
    const line = `${d.letter} — ${d.portuguese} (${d.english}): ${d.summary}`;
    const wrapped = doc.splitTextToSize(line, CONTENT_W - 4);
    y = ensureSpace(doc, y, wrapped.length * 3.6 + 2, "Núcleo Científico & Regulatório");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.6);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(wrapped, MARGIN + 2, y);
    y += wrapped.length * 3.6 + 1.4;
  });

  // Regulatory Matrix
  y += 4;
  y = ensureSpace(doc, y, 42, "Núcleo Científico & Regulatório");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...PALETTE.teal);
  doc.text("Matriz de Aderência Regulatória Brasileira & Sistema ESG 9.17", MARGIN, y);
  y += 5;

  REGULATORY_PILLARS.forEach((reg) => {
    const body = `${reg.subtitle} | ${reg.odsEsg} — Mecanismo FPT: ${reg.mechanism}`;
    const lines = doc.splitTextToSize(body, CONTENT_W - 8);
    const h = 10.5 + lines.length * 3.5;
    y = ensureSpace(doc, y, h + 3, "Núcleo Científico & Regulatório");

    doc.setFillColor(...PALETTE.surface);
    doc.setDrawColor(...PALETTE.border);
    doc.roundedRect(MARGIN, y, CONTENT_W, h, 1.8, 1.8, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.4);
    doc.setTextColor(...PALETTE.ink);
    doc.text(`${reg.code} · ${reg.title}`, MARGIN + 4, y + 5.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.4);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(lines, MARGIN + 4, y + 9.8);
    y += h + 3;
  });

  // =========================================================================
  // PÁGINA 6/7 — ÁRVORE DE CONHECIMENTO TOCTECH (RAIZ → TOGAF → TOC → TECH)
  // =========================================================================
  doc.addPage();
  paintBackdrop(doc);
  drawRunningHeader(doc, "Árvore de Conhecimento TOCTECH");
  y = 23;

  y = drawSectionHeading(
    doc,
    y,
    "06 · Modelo de Árvore de Conhecimento TOCTECH",
    "Caminho Ótimo de Compreensão Sistêmica: Raiz → TOGAF 4D → TOC → Frutos Tech",
  );

  TOCTECH_KNOWLEDGE_TREE.forEach((node) => {
    const evLines = doc.splitTextToSize(`Evidência auditada: ${node.evidenceFromSite}`, CONTENT_W - 9);
    const insLines = doc.splitTextToSize(`Leitura sistêmica: ${node.strategicInsight}`, CONTENT_W - 9);
    const elLines = node.keyElements.flatMap((el) => doc.splitTextToSize(`• ${el}`, CONTENT_W - 9));
    const actLines = doc.splitTextToSize(`Diretriz de execução: ${node.nextAction}`, CONTENT_W - 9);

    const cardH =
      15 +
      evLines.length * 3.4 +
      insLines.length * 3.5 +
      elLines.length * 3.4 +
      actLines.length * 3.5 +
      8;

    y = ensureSpace(doc, y, cardH + 4, "Árvore de Conhecimento TOCTECH");

    const accent =
      node.level === 0
        ? PALETTE.teal
        : node.level === 1
          ? PALETTE.navy
          : node.level === 2
            ? PALETTE.amber
            : PALETTE.emerald;

    doc.setFillColor(...PALETTE.surface);
    doc.setDrawColor(...accent);
    doc.setLineWidth(0.45);
    doc.roundedRect(MARGIN, y, CONTENT_W, cardH, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...accent);
    doc.text(`${node.layerCode} · ${node.layerName.toUpperCase()}`, MARGIN + 4.5, y + 5.8);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.4);
    doc.setTextColor(...PALETTE.ink);
    doc.text(node.title, MARGIN + 4.5, y + 11);

    let cy = y + 15.8;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.4);
    doc.setTextColor(...PALETTE.inkMuted);
    doc.text(evLines, MARGIN + 4.5, cy);
    cy += evLines.length * 3.4 + 2;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.6);
    doc.setTextColor(...PALETTE.ink);
    doc.text(insLines, MARGIN + 4.5, cy);
    cy += insLines.length * 3.5 + 2;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.4);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(elLines, MARGIN + 4.5, cy);
    cy += elLines.length * 3.4 + 2;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(...accent);
    doc.text(actLines, MARGIN + 4.5, cy);

    y += cardH + 4;
  });

  // 5 Focusing Steps of TOC
  y = ensureSpace(doc, y, 48, "Árvore de Conhecimento TOCTECH");
  y = drawSectionHeading(
    doc,
    y,
    "07 · Focalização TOC (Goldratt)",
    "Os 5 Passos de Focalização Aplicados à Evolução do Instituto",
  );

  TOC_FOCUSING_STEPS.forEach((s) => {
    const lines = doc.splitTextToSize(`${s.principle} — ${s.applicationToFpt}`, CONTENT_W - 8);
    const h = 10 + lines.length * 3.5;
    y = ensureSpace(doc, y, h + 3, "Árvore de Conhecimento TOCTECH");

    doc.setFillColor(...PALETTE.surfaceMuted);
    doc.setDrawColor(...PALETTE.border);
    doc.roundedRect(MARGIN, y, CONTENT_W, h, 1.8, 1.8, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.3);
    doc.setTextColor(...PALETTE.amber);
    doc.text(s.step.toUpperCase(), MARGIN + 4, y + 5.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...PALETTE.inkSecondary);
    doc.text(lines, MARGIN + 4, y + 9.8);
    y += h + 3;
  });

  // =========================================================================
  // PÁGINA 8 — MATRIZ DE CONVERGÊNCIA PARA A NOVA LINHA OFICIAL DO APP
  // =========================================================================
  doc.addPage();
  paintBackdrop(doc);
  drawRunningHeader(doc, "Blueprint de Convergência");
  y = 23;

  y = drawSectionHeading(
    doc,
    y,
    "08 · Arquitetura da Nova Linha Oficial",
    "Matriz de Convergência: Site Oficial Atual × Ativos Vivos Deste Aplicativo",
  );

  CONVERGENCE_MATRIX.forEach((row) => {
    const c1 = doc.splitTextToSize(`Site atual: ${row.currentOfficialSite}`, CONTENT_W - 9);
    const c2 = doc.splitTextToSize(`Ativo vivo aqui: ${row.existingAppAsset}`, CONTENT_W - 9);
    const c3 = doc.splitTextToSize(`Nova linha oficial: ${row.unifiedOfficialLine}`, CONTENT_W - 9);
    const h = 13 + (c1.length + c2.length + c3.length) * 3.5 + 5;

    y = ensureSpace(doc, y, h + 3.5, "Blueprint de Convergência");

    doc.setFillColor(...PALETTE.surface);
    doc.setDrawColor(...PALETTE.border);
    doc.roundedRect(MARGIN, y, CONTENT_W, h, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.8);
    doc.setTextColor(...PALETTE.ink);
    doc.text(row.area, MARGIN + 4.5, y + 6);

    let cy = y + 10.8;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...PALETTE.inkMuted);
    doc.text(c1, MARGIN + 4.5, cy);
    cy += c1.length * 3.5 + 1.5;

    doc.setTextColor(...PALETTE.navy);
    doc.text(c2, MARGIN + 4.5, cy);
    cy += c2.length * 3.5 + 1.5;

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...PALETTE.teal);
    doc.text(c3, MARGIN + 4.5, cy);

    y += h + 3.5;
  });

  // =========================================================================
  // PÁGINA 9+ — ANEXO INTEGRAL: SUPER PROMPT TOCTECH
  // =========================================================================
  doc.addPage();
  paintBackdrop(doc);
  drawRunningHeader(doc, "Anexo · Super Prompt TOCTECH");
  y = 23;

  y = drawSectionHeading(
    doc,
    y,
    "09 · Anexo Reutilizável",
    "Super Prompt TOCTECH para Auditoria Sistêmica & Evolução Contínua",
  );

  const promptParagraphs = TOCTECH_SUPER_PROMPT.split("\n");
  promptParagraphs.forEach((paragraph) => {
    const wrapped = paragraph.trim() === "" ? [""] : doc.splitTextToSize(paragraph, CONTENT_W);
    const needed = Math.max(3.5, wrapped.length * 3.5);
    y = ensureSpace(doc, y, needed + 1, "Anexo · Super Prompt TOCTECH");

    doc.setFont("courier", "normal");
    doc.setFontSize(7.4);
    doc.setTextColor(...PALETTE.ink);
    if (wrapped[0] !== "") {
      doc.text(wrapped, MARGIN, y);
    }
    y += needed;
  });

  drawFooters(doc);
  return doc;
}

export function downloadInstitutoToctechPdf(): string {
  const filename = "estudo-instituto-felicidade-para-todos-toctech.pdf";
  const doc = generateInstitutoToctechPdf();
  doc.save(filename);
  return filename;
}
