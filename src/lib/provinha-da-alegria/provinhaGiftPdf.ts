/**
 * Gerador em PDF Edição Colecionável (+120%) dos Presentes & Poemas da Roleta do Bem-Estar:
 * - Brasão Vetorial de 5 Pétalas Solar Prism + Marca Oficial Instituto Felicidade para Todos
 * - Moldura museológica dupla com 4 rosetas geométricas + marca-d'água floral suave
 * - Ponte Aula -> Poema -> Família com Cartão Visual de Vídeo TED Científico, botão clicável no PDF e QR Code escaneável
 * - Espaço nobre dedicado ao Oferecedor (Parceiro da Educação / Escola / Apoiador / Família) com área de chancela
 * - Layout dinâmico com cursorY seguro (zero sobreposição de texto em A4)
 */

import jsPDF from "jspdf";
import QRCode from "qrcode";
import {
  BENEFIT_TIERS,
  getPartnerById,
  getStudyById,
  type BenefitTierId,
  type ImpactWheelSlice,
} from "./provinhaAlegria2Engine";
import {
  buildFamilyInviteUrl,
  getFamilyTedById,
} from "@/lib/family/familyPortalEngine";

export interface RouletteGiftPdfInput {
  readonly slice: ImpactWheelSlice;
  readonly tierId: BenefitTierId;
  readonly studentName: string;
  readonly partnerId: string;
  /** Nome opcional do oferecedor personalizado (ex.: nome da escola, familiar ou Parceiro da Educação) */
  readonly offerorName?: string;
}

function drawSolarFilament(doc: jsPDF, x1: number, x2: number, y: number, width = 0.9): void {
  const segments: Array<{ hex: [number, number, number]; ratio: number }> = [
    { hex: [0, 194, 203], ratio: 0.2 },
    { hex: [78, 173, 43], ratio: 0.2 },
    { hex: [255, 189, 12], ratio: 0.2 },
    { hex: [254, 169, 23], ratio: 0.2 },
    { hex: [215, 23, 101], ratio: 0.2 },
  ];
  const totalW = x2 - x1;
  let cursor = x1;
  doc.setLineWidth(width);
  for (const seg of segments) {
    const w = totalW * seg.ratio;
    doc.setDrawColor(...seg.hex);
    doc.line(cursor, y, cursor + w, y);
    cursor += w;
  }
}

/**
 * Desenha o Emblema Vetorial Oficial de 5 Pétalas Solar Prism do Instituto Felicidade para Todos.
 */
function drawInstituteSolarEmblem(doc: jsPDF, cx: number, cy: number): void {
  const petals: Array<{ dx: number; dy: number; rx: number; ry: number; rgb: [number, number, number] }> = [
    { dx: -7.2, dy: 1.2, rx: 1.4, ry: 3.4, rgb: [0, 194, 203] },
    { dx: -3.6, dy: 0.2, rx: 1.5, ry: 4.2, rgb: [78, 173, 43] },
    { dx: 0, dy: -0.5, rx: 1.6, ry: 4.8, rgb: [255, 189, 12] },
    { dx: 3.6, dy: 0.2, rx: 1.5, ry: 4.2, rgb: [254, 169, 23] },
    { dx: 7.2, dy: 1.2, rx: 1.4, ry: 3.4, rgb: [215, 23, 101] },
  ];

  doc.setDrawColor(214, 184, 114);
  doc.setLineWidth(0.35);
  doc.circle(cx, cy + 1.2, 10.4, "S");
  doc.setDrawColor(232, 212, 164);
  doc.setLineWidth(0.2);
  doc.circle(cx, cy + 1.2, 8.9, "S");

  for (const p of petals) {
    doc.setFillColor(...p.rgb);
    doc.ellipse(cx + p.dx, cy + p.dy, p.rx, p.ry, "F");
  }

  doc.setFont("times", "bold");
  doc.setFontSize(8);
  doc.setTextColor(150, 109, 32);
  doc.text("IFT", cx, cy + 8.6, { align: "center" });
}

function drawCornerOrnament(doc: jsPDF, x: number, y: number, sx: number, sy: number): void {
  doc.setDrawColor(184, 144, 58);
  doc.setFillColor(198, 158, 72);
  doc.setLineWidth(0.45);
  doc.line(x, y, x + sx * 8.5, y);
  doc.line(x, y, x, y + sy * 8.5);
  doc.setLineWidth(0.25);
  doc.line(x + sx * 2.3, y + sy * 2.3, x + sx * 6.5, y + sy * 2.3);
  doc.line(x + sx * 2.3, y + sy * 2.3, x + sx * 2.3, y + sy * 6.5);
  doc.circle(x + sx * 4.0, y + sy * 4.0, 1.0, "F");
}

function drawFloralWatermark(doc: jsPDF, cx: number, cy: number): void {
  doc.setDrawColor(237, 227, 203);
  doc.setLineWidth(0.3);
  doc.circle(cx, cy, 44, "S");
  doc.circle(cx, cy, 38, "S");
  doc.circle(cx, cy, 24, "S");
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const x1 = cx + Math.cos(angle) * 24;
    const y1 = cy + Math.sin(angle) * 24;
    const x2 = cx + Math.cos(angle) * 38;
    const y2 = cy + Math.sin(angle) * 38;
    doc.line(x1, y1, x2, y2);
  }
}

function resolveLinkedTedId(slice: ImpactWheelSlice): string {
  if (slice.permaCode === "R") return "waldinger-good-life";
  if (slice.permaCode === "P" || slice.permaCode === "E") return "santos-wellbeing-science";
  return "dweck-growth-mindset";
}

export async function downloadRouletteGiftPdf({
  slice,
  tierId,
  studentName,
  partnerId,
  offerorName,
}: RouletteGiftPdfInput): Promise<void> {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const W = 210;
  const H = 297;
  const partner = getPartnerById(partnerId);
  const study = getStudyById(slice.studyId);
  const tierDef = BENEFIT_TIERS.find((t) => t.id === tierId) ?? BENEFIT_TIERS[0];
  const tierPrize = slice.tiers[tierId];
  const safeName = studentName.trim() || "Estudante do Florescimento";
  const resolvedOfferor = offerorName?.trim() || partner.name;
  const todayLabel = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());
  const giftCode = `IFT-RLT-${slice.permaCode}-${String(Date.now()).slice(-4)}`;

  const linkedTed = getFamilyTedById(resolveLinkedTedId(slice));
  const poemId = slice.id.includes("professor")
    ? "poema-gratidao-professor"
    : "poema-aula-01-familia";

  const familyInviteUrl = buildFamilyInviteUrl({
    tipo: slice.aula1Poem ? "poema" : "ted",
    tedId: linkedTed.id,
    poemId: slice.aula1Poem ? poemId : undefined,
    fromName: safeName,
    toName: slice.id.includes("professor") ? "Professor(a) Inspirador(a)" : "Família",
    lessonTitle: linkedTed.linkedLessonTitle,
    giftTitle: slice.aula1Poem ? slice.aula1Poem.title : tierPrize.prizeTitle,
    offerorName: resolvedOfferor,
  });

  let qrDataUrl: string | null = null;
  try {
    qrDataUrl = await QRCode.toDataURL(familyInviteUrl, {
      width: 200,
      margin: 1,
      color: { dark: "#162033", light: "#FFFDF8" },
    });
  } catch {
    qrDataUrl = null;
  }

  // Fundo Pergaminho Quente Editorial
  doc.setFillColor(251, 247, 237);
  doc.rect(0, 0, W, H, "F");

  // Moldura Dupla Museológica + 4 Ornamentos de Canto
  doc.setDrawColor(184, 144, 58);
  doc.setLineWidth(1.1);
  doc.rect(10.5, 10.5, W - 21, H - 21, "S");

  doc.setDrawColor(214, 184, 114);
  doc.setLineWidth(0.45);
  doc.rect(14.8, 14.8, W - 29.6, H - 29.6, "S");

  drawCornerOrnament(doc, 17, 17, 1, 1);
  drawCornerOrnament(doc, W - 17, 17, -1, 1);
  drawCornerOrnament(doc, 17, H - 17, 1, -1);
  drawCornerOrnament(doc, W - 17, H - 17, -1, -1);

  // Filamentos Prisma Solar Superior e Inferior
  drawSolarFilament(doc, 30, W - 30, 17.8, 0.9);
  drawSolarFilament(doc, 36, W - 36, H - 17.8, 0.85);

  // Marca-d'água Floral Suave Central
  drawFloralWatermark(doc, W / 2, 126);

  // Brasão Oficial do Instituto no Topo
  drawInstituteSolarEmblem(doc, W / 2, 29.5);

  // Cabeçalho Institucional
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.2);
  doc.setTextColor(11, 110, 117);
  doc.text("INSTITUTO FELICIDADE PARA TODOS  ·  ECOSSISTEMA MINHA FELICIDADE", W / 2, 44.5, {
    align: "center",
  });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.4);
  doc.setTextColor(154, 107, 32);
  doc.text(
    `${slice.label.toUpperCase()}  ·  ${slice.permaDimension.toUpperCase()}  ·  ${tierDef.label.toUpperCase()}`,
    W / 2,
    49.5,
    { align: "center" },
  );

  let y = 59.5;

  if (slice.aula1Poem) {
    // POEMA COLECIONÁVEL DA AULA 1 (FAMÍLIA OU PROFESSOR) — ritmo compacto e elegante para caber a Ponte TED + Oferecedor sem colisão
    doc.setFont("times", "bold");
    doc.setFontSize(19.5);
    doc.setTextColor(30, 25, 18);
    const titleLines = doc.splitTextToSize(slice.aula1Poem.title, 152);
    doc.text(titleLines, W / 2, y, { align: "center" });
    y += titleLines.length * 7.2 + 1.5;

    doc.setFont("times", "italic");
    doc.setFontSize(10.2);
    doc.setTextColor(140, 90, 18);
    doc.text(`${slice.aula1Poem.subtitle}  ·  ${linkedTed.linkedLessonTitle}`, W / 2, y, {
      align: "center",
      maxWidth: 156,
    });
    y += 5.5;

    // Divisor Dourado com Losango
    doc.setDrawColor(197, 160, 76);
    doc.setLineWidth(0.45);
    doc.line(58, y, W / 2 - 4, y);
    doc.line(W / 2 + 4, y, W - 58, y);
    doc.setFillColor(197, 160, 76);
    doc.circle(W / 2, y, 1.0, "F");
    y += 6.5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(71, 85, 105);
    doc.text(slice.aula1Poem.dedicationLine, W / 2, y, { align: "center" });
    y += 7.5;

    // Estrofes em tipografia editorial serifa itálica (com passo controlado)
    const totalVerses = slice.aula1Poem.stanzas.reduce((sum, s) => sum + s.length, 0);
    const verseStep = totalVerses > 12 ? 5.1 : 5.7;
    const stanzaGap = totalVerses > 12 ? 3.2 : 3.8;

    doc.setFont("times", "italic");
    doc.setFontSize(totalVerses > 12 ? 11.4 : 12.2);
    doc.setTextColor(26, 22, 16);
    for (const stanza of slice.aula1Poem.stanzas) {
      for (const verse of stanza) {
        doc.text(verse, W / 2, y, { align: "center" });
        y += verseStep;
      }
      y += stanzaGap;
    }

    // Assinatura afetiva do estudante
    doc.setFont("times", "bolditalic");
    doc.setFontSize(13.2);
    doc.setTextColor(11, 110, 117);
    doc.text(`Com carinho, ${safeName}`, W / 2, y + 0.5, { align: "center" });
    y += 7.2;

    // Quadro Científico compacto
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.9);
    const refLines = doc.splitTextToSize(slice.aula1Poem.closingReflection, 148).slice(0, 2);
    const refBoxH = Math.max(15.5, refLines.length * 4.2 + 8.5);
    doc.setFillColor(255, 253, 248);
    doc.setDrawColor(214, 198, 162);
    doc.setLineWidth(0.35);
    doc.roundedRect(23, y, W - 46, refBoxH, 2.8, 2.8, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.1);
    doc.setTextColor(154, 107, 32);
    doc.text("POR QUE ESTE POEMA DA AULA TRANSFORMA VÍNCULOS (CIÊNCIA DA FELICIDADE)", W / 2, y + 5.2, {
      align: "center",
    });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.9);
    doc.setTextColor(58, 66, 80);
    doc.text(refLines, W / 2, y + 10.2, { align: "center" });
    y += refBoxH + 4.5;
  } else {
    // CARTÃO-BENEFÍCIO / DESCONTO / KIT ESCOLA / MISSÃO SOLIDÁRIA
    doc.setFont("times", "bold");
    doc.setFontSize(20);
    doc.setTextColor(30, 25, 18);
    const titleLines = doc.splitTextToSize(tierPrize.prizeTitle, 152);
    doc.text(titleLines, W / 2, y, { align: "center" });
    y += titleLines.length * 8.0 + 2.5;

    doc.setDrawColor(197, 160, 76);
    doc.setLineWidth(0.5);
    doc.line(58, y, W - 58, y);
    y += 8.5;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(11, 110, 117);
    doc.text(`CONCEDIDO A: ${safeName.toUpperCase()}`, W / 2, y, { align: "center" });
    y += 8.5;

    doc.setFont("times", "normal");
    doc.setFontSize(12.2);
    doc.setTextColor(34, 42, 56);
    const descLines = doc.splitTextToSize(tierPrize.prizeDescription, 146);
    doc.text(descLines, W / 2, y, { align: "center" });
    y += descLines.length * 6.0 + 7;

    // Ação de Impacto Positivo
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.0);
    const actLines = doc.splitTextToSize(tierPrize.nextActionHint, 144).slice(0, 3);
    const actBoxH = Math.max(22, actLines.length * 4.8 + 11);
    doc.setFillColor(255, 253, 248);
    doc.setDrawColor(214, 198, 162);
    doc.setLineWidth(0.4);
    doc.roundedRect(23, y, W - 46, actBoxH, 3, 3, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.6);
    doc.setTextColor(154, 107, 32);
    doc.text("COMO ATIVAR ESTE BENEFÍCIO", W / 2, y + 6.5, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.0);
    doc.setTextColor(30, 41, 59);
    doc.text(actLines, W / 2, y + 13, { align: "center" });
    y += actBoxH + 5;

    // Estudo Científico Associado
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.4);
    const studyLines = doc
      .splitTextToSize(`${study.summaryPtBr} ${study.mechanismPtBr}`, 146)
      .slice(0, 3);
    const studyBoxH = Math.max(24, studyLines.length * 4.5 + 11.5);
    doc.setFillColor(242, 250, 249);
    doc.setDrawColor(179, 218, 214);
    doc.roundedRect(23, y, W - 46, studyBoxH, 3, 3, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(11, 110, 117);
    doc.text(
      `EVIDÊNCIA CIENTÍFICA · ${study.authorsAndYear.toUpperCase()} (${study.journal.toUpperCase()})`,
      W / 2,
      y + 6.8,
      { align: "center" },
    );
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.4);
    doc.setTextColor(45, 58, 72);
    doc.text(studyLines, W / 2, y + 13, { align: "center" });
    y += studyBoxH + 6;
  }

  // ─── PONTE FAMÍLIA–ESCOLA (+120%): CARTÃO VISUAL DE VÍDEO TED + CTA CLICÁVEL + QR CODE ───
  const offerorBoxH = 31;
  const offerorBoxY = H - 56;
  const bridgeBoxH = 35;
  const bridgeY = Math.min(Math.max(y, offerorBoxY - bridgeBoxH - 4.5), offerorBoxY - bridgeBoxH - 3.5);

  const boxX = 23;
  const boxW = W - 46;

  doc.setFillColor(240, 250, 249);
  doc.setDrawColor(0, 168, 178);
  doc.setLineWidth(0.5);
  doc.roundedRect(boxX, bridgeY, boxW, bridgeBoxH, 3.2, 3.2, "FD");

  const qrSize = 24;
  const leftColW = qrDataUrl ? boxW - qrSize - 18 : boxW - 12;

  // Badge TED + Aprofundamento da Aula
  doc.setFillColor(225, 29, 72);
  doc.roundedRect(boxX + 4.5, bridgeY + 4, 24, 5.2, 1.3, 1.3, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(6.6);
  doc.setTextColor(255, 255, 255);
  doc.text("VÍDEO TED", boxX + 16.5, bridgeY + 7.4, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.setTextColor(11, 110, 117);
  doc.text(
    slice.aula1Poem
      ? "APROFUNDE O POEMA DA AULA COM A SUA FAMÍLIA"
      : "PONTE FAMÍLIA–ESCOLA · CONTEÚDO CIENTÍFICO RECOMENDADO",
    boxX + 31,
    bridgeY + 7.5,
  );

  doc.setFont("times", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(22, 32, 51);
  const tedHeading = doc.splitTextToSize(
    `${linkedTed.title} (${linkedTed.speaker})`,
    leftColW,
  )[0] ?? linkedTed.title;
  doc.text(tedHeading, boxX + 4.5, bridgeY + 13.8);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(58, 72, 90);
  const tedSummaryLines = doc
    .splitTextToSize(
      `Assista ao TED (${linkedTed.durationLabel}) e desbloqueie o Guia da Aula + 3 perguntas para conversar à mesa em família.`,
      leftColW,
    )
    .slice(0, 2);
  doc.text(tedSummaryLines, boxX + 4.5, bridgeY + 18.6);

  // Botão CTA clicável nativo do PDF (largura medida dinamicamente + seta vetorial nítida sem glifo WinAnsi)
  const ctaX = boxX + 4.5;
  const ctaY = bridgeY + bridgeBoxH - 9.4;
  const ctaH = 7.2;
  const ctaLabel = "CLIQUE PARA ABRIR O TED & PORTAL DA FAMÍLIA";
  doc.setFont("helvetica", "bold");
  let ctaFontSize = 6.9;
  doc.setFontSize(ctaFontSize);
  const arrowZoneW = 7.5;
  const minPadX = 6.5;
  while (doc.getTextWidth(ctaLabel) + arrowZoneW + minPadX * 2 > leftColW && ctaFontSize > 5.6) {
    ctaFontSize -= 0.25;
    doc.setFontSize(ctaFontSize);
  }
  const measuredTextW = doc.getTextWidth(ctaLabel);
  const ctaW = Math.min(leftColW, Math.max(88, measuredTextW + arrowZoneW + minPadX * 2));

  // Sombra sutil + botão magenta com filete dourado interno
  doc.setFillColor(186, 18, 86);
  doc.roundedRect(ctaX, ctaY + 0.45, ctaW, ctaH, 2.0, 2.0, "F");
  doc.setFillColor(215, 23, 101);
  doc.roundedRect(ctaX, ctaY, ctaW, ctaH, 2.0, 2.0, "F");

  const contentTotalW = measuredTextW + arrowZoneW;
  const textStartX = ctaX + (ctaW - contentTotalW) / 2;
  doc.setTextColor(255, 255, 255);
  doc.text(ctaLabel, textStartX, ctaY + 4.65);

  // Seta vetorial direita nítida (evita glifo corrompido WinAnsi)
  const arrX = textStartX + measuredTextW + 2.4;
  const arrY = ctaY + ctaH / 2 + 0.1;
  doc.setDrawColor(255, 240, 200);
  doc.setLineWidth(0.45);
  doc.line(arrX, arrY, arrX + 3.4, arrY);
  doc.line(arrX + 2.1, arrY - 1.15, arrX + 3.5, arrY);
  doc.line(arrX + 2.1, arrY + 1.15, arrX + 3.5, arrY);

  doc.link(ctaX, ctaY, ctaW, ctaH, { url: familyInviteUrl });

  // QR Code escaneável + clicável à direita
  if (qrDataUrl) {
    const qrX = boxX + boxW - qrSize - 4.5;
    const qrY = bridgeY + 3.6;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(197, 160, 76);
    doc.setLineWidth(0.35);
    doc.roundedRect(qrX - 1, qrY - 1, qrSize + 2, qrSize + 2, 1.5, 1.5, "FD");
    doc.addImage(qrDataUrl, "PNG", qrX, qrY, qrSize, qrSize);
    doc.link(qrX - 1, qrY - 1, qrSize + 2, qrSize + 2, { url: familyInviteUrl });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(5.7);
    doc.setTextColor(11, 110, 117);
    doc.text("ESCANEIE OU CLIQUE", qrX + qrSize / 2, qrY + qrSize + 3.4, {
      align: "center",
    });
  }

  // ─── ESPAÇO NOBRE DEDICADO AO OFERECEDOR (Parceiro da Educação / Escola / Apoiador / Família) ───
  doc.setFillColor(255, 252, 244);
  doc.setDrawColor(197, 160, 76);
  doc.setLineWidth(0.55);
  doc.roundedRect(23, offerorBoxY, W - 46, offerorBoxH, 3.2, 3.2, "FD");

  // Coluna Esquerda: Oferecedor + Benefício
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  doc.setTextColor(154, 107, 32);
  doc.text("OFERECIDO COM ALEGRIA POR (PARCEIRO DA EDUCAÇÃO)", 30, offerorBoxY + 7.2);

  doc.setFont("times", "bold");
  doc.setFontSize(12.2);
  doc.setTextColor(26, 22, 16);
  doc.text(resolvedOfferor, 30, offerorBoxY + 14);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.4);
  doc.setTextColor(71, 85, 105);
  const contribLines = doc
    .splitTextToSize(`${partner.category} · ${partner.benefitContribution}`, 102)
    .slice(0, 2);
  doc.text(contribLines, 30, offerorBoxY + 19.8);

  // Coluna Direita: Espaço reservado para Chancela / Assinatura / Selo do Oferecedor
  doc.setDrawColor(214, 198, 162);
  doc.setLineWidth(0.35);
  doc.line(138, offerorBoxY + 4.5, 138, offerorBoxY + offerorBoxH - 4.5);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(6.8);
  doc.setTextColor(11, 110, 117);
  doc.text("CHANCELA / ESPAÇO DO OFERECEDOR", 162, offerorBoxY + 7.5, { align: "center" });

  doc.setDrawColor(197, 160, 76);
  doc.setLineWidth(0.45);
  doc.circle(162, offerorBoxY + 16.2, 5.6, "S");
  doc.setFont("times", "bold");
  doc.setFontSize(7.2);
  doc.setTextColor(140, 90, 18);
  doc.text(partner.sealMonogram.slice(0, 4).toUpperCase(), 162, offerorBoxY + 17.4, {
    align: "center",
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.4);
  doc.setTextColor(100, 116, 139);
  doc.text("Assinatura / Carimbo / Mensagem", 162, offerorBoxY + 26.8, { align: "center" });

  // Rodapé de Autenticidade
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.2);
  doc.setTextColor(105, 92, 68);
  doc.text(
    `Emitido em ${todayLabel} · Código ${giftCode} · Instituto Felicidade para Todos (LGPD Art. 14)`,
    W / 2,
    H - 21.2,
    { align: "center" },
  );

  const safeSlug = safeName
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 28);

  doc.save(`presente-roleta-${slice.id}-${safeSlug || "estudante"}.pdf`);
}
