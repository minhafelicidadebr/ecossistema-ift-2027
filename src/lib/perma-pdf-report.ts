import { jsPDF } from "jspdf";
import {
  INSTITUTE_BRAND,
  NON_CLINICAL_ESCALATION_NOTE,
  PERMA_METHODOLOGICAL_CREDIT,
  ZONE_LABELS,
  type PermaAssessmentResult,
} from "@/lib/perma-assessment";

async function loadImageAsDataUrl(src: string): Promise<string | null> {
  try {
    const res = await fetch(src);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        resolve(typeof reader.result === "string" ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function drawArcSegments(
  doc: jsPDF,
  cx: number,
  cy: number,
  radius: number,
  startDeg: number,
  endDeg: number,
  color: [number, number, number],
  lineWidth: number,
) {
  doc.setDrawColor(color[0], color[1], color[2]);
  doc.setLineWidth(lineWidth);
  const steps = Math.max(12, Math.ceil(Math.abs(endDeg - startDeg) / 5));
  let prevX = cx + radius * Math.cos((startDeg * Math.PI) / 180);
  let prevY = cy + radius * Math.sin((startDeg * Math.PI) / 180);
  for (let i = 1; i <= steps; i++) {
    const deg = startDeg + ((endDeg - startDeg) * i) / steps;
    const x = cx + radius * Math.cos((deg * Math.PI) / 180);
    const y = cy + radius * Math.sin((deg * Math.PI) / 180);
    doc.line(prevX, prevY, x, y);
    prevX = x;
    prevY = y;
  }
}

function drawHexRadarChart(
  doc: jsPDF,
  cx: number,
  cy: number,
  maxRadius: number,
  result: PermaAssessmentResult,
) {
  const count = result.dimensions.length; // 6 pillars
  const angleFor = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / count;

  // Concentric reference rings (25%, 50%, 75%, 100%)
  const rings = [0.25, 0.5, 0.75, 1];
  for (const rFrac of rings) {
    const r = maxRadius * rFrac;
    doc.setDrawColor(rFrac === 0.75 ? 16 : 215, rFrac === 0.75 ? 185 : 222, rFrac === 0.75 ? 129 : 230);
    doc.setLineWidth(rFrac === 0.75 ? 0.35 : 0.2);
    for (let i = 0; i < count; i++) {
      const a1 = angleFor(i);
      const a2 = angleFor((i + 1) % count);
      doc.line(
        cx + r * Math.cos(a1),
        cy + r * Math.sin(a1),
        cx + r * Math.cos(a2),
        cy + r * Math.sin(a2),
      );
    }
  }

  // Axis spokes & outer labels
  for (let i = 0; i < count; i++) {
    const dim = result.dimensions[i];
    const angle = angleFor(i);
    doc.setDrawColor(215, 222, 230);
    doc.setLineWidth(0.2);
    doc.line(cx, cy, cx + maxRadius * Math.cos(angle), cy + maxRadius * Math.sin(angle));

    const labelR = maxRadius + 6.5;
    const lx = cx + labelR * Math.cos(angle);
    const ly = cy + labelR * Math.sin(angle) + 1;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(22, 32, 51);
    doc.text(`${dim.key} (${dim.score}%)`, lx, ly, { align: "center" });
  }

  // Data polygon fill + stroke
  const points: [number, number][] = result.dimensions.map((dim, i) => {
    const r = maxRadius * Math.max(0.08, dim.score / 100);
    const angle = angleFor(i);
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  });

  // Draw translucent polygon outline & vertices
  doc.setFillColor(209, 250, 229);
  doc.setDrawColor(15, 118, 110);
  doc.setLineWidth(0.7);
  const pathLines = points.slice(1).map(([x, y], idx) => [
    x - points[idx][0],
    y - points[idx][1],
  ]);
  doc.lines(pathLines, points[0][0], points[0][1], [1, 1], "FD", true);

  for (let i = 0; i < count; i++) {
    const [px, py] = points[i];
    const [r, g, b] = hexToRgb(result.dimensions[i].meta.colorHex);
    doc.setFillColor(r, g, b);
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(0.4);
    doc.circle(px, py, 1.5, "FD");
  }
}

export async function downloadPermaPdfReport(result: PermaAssessmentResult): Promise<void> {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageW = 210;
  const pageH = 297;
  const margin = 15;
  const contentW = pageW - margin * 2;

  const [logoHorizontalData, logoFullData] = await Promise.all([
    loadImageAsDataUrl(INSTITUTE_BRAND.logoHorizontalLocal),
    loadImageAsDataUrl(INSTITUTE_BRAND.logoFullLocal),
  ]);

  const formattedDate = new Date(result.completedAtIso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const zoneInfo = ZONE_LABELS[result.overallZone];
  const zoneRgb = hexToRgb(zoneInfo.hex);

  // ═══════════════════════════════════════════════════════════════════════════
  // PAGE 1 — CAPA EXECUTIVA + DASHBOARD VISUAL PERMA+V
  // ═══════════════════════════════════════════════════════════════════════════

  // Deep Editorial Header Banner
  doc.setFillColor(15, 23, 42); // Slate 900
  doc.rect(0, 0, pageW, 40, "F");
  // Gold/Emerald top accent stripe
  doc.setFillColor(15, 118, 110);
  doc.rect(0, 0, pageW * 0.65, 2.5, "F");
  doc.setFillColor(245, 158, 11);
  doc.rect(pageW * 0.65, 0, pageW * 0.35, 2.5, "F");

  if (logoHorizontalData) {
    // 223x55 ratio ≈ 4.05
    doc.addImage(logoHorizontalData, "PNG", margin, 10, 48, 11.8);
  } else {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(255, 255, 255);
    doc.text(INSTITUTE_BRAND.name, margin, 18);
  }

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  doc.text("PESQUISA DE BEM-ESTAR ESTUDANTIL · INSPIRADA NO MODELO PERMA", pageW - margin, 14, {
    align: "right",
  });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(253, 224, 71);
  doc.text(formattedDate.toUpperCase(), pageW - margin, 20, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(226, 232, 240);
  doc.text(
    `Preparado para ${result.participantName} (${result.participantEmail})`,
    margin,
    33,
  );

  // Personalized Headline & Intimate Narrative Block
  let y = 50;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(15, 118, 110);
  doc.text("SEU MAPA DE FLORESCIMENTO · ULTIMAS 2 SEMANAS", margin, y);

  y += 6;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15.5);
  doc.setTextColor(22, 32, 51);
  const headlineLines = doc.splitTextToSize(result.intimateHeadline, contentW);
  doc.text(headlineLines, margin, y);
  y += headlineLines.length * 6.5 + 2;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const narrativeLines = doc.splitTextToSize(result.intimateNarrative, contentW);
  doc.text(narrativeLines, margin, y);
  y += narrativeLines.length * 4.7 + 6;

  // Dual Visual Panel: Left = Circular Overall Gauge + Summary | Right = Hexagonal Radar Chart
  const panelH = 74;
  // Left Card (Overall Score Ring)
  const leftW = 72;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, y, leftW, panelH, 3, 3, "FD");

  const ringCx = margin + leftW / 2;
  const ringCy = y + 29;
  const ringR = 17;
  drawArcSegments(doc, ringCx, ringCy, ringR, -90, 270, [226, 232, 240], 3.2);
  const sweep = Math.max(8, (result.overallScore / 100) * 360);
  drawArcSegments(doc, ringCx, ringCy, ringR, -90, -90 + sweep, zoneRgb, 3.2);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(22, 32, 51);
  doc.text(`${result.overallScore}%`, ringCx, ringCy + 2, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text("INDICE GERAL", ringCx, ringCy + 7, { align: "center" });

  // Zone pill inside left card
  doc.setFillColor(zoneRgb[0], zoneRgb[1], zoneRgb[2]);
  doc.roundedRect(margin + 12, y + 52, leftW - 24, 7, 2, 2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text(zoneInfo.label.toUpperCase(), ringCx, y + 56.7, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text("0-39 Atencao · 40-69 Desenv. · 70-100 Forca", ringCx, y + 67, {
    align: "center",
  });

  // Right Card (Hexagonal Radar Chart)
  const rightX = margin + leftW + 6;
  const rightW = contentW - leftW - 6;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(rightX, y, rightW, panelH, 3, 3, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(22, 32, 51);
  doc.text("RADAR DOS 6 PILARES PERMA+V", rightX + 6, y + 7);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(15, 118, 110);
  doc.text("Linha verde: meta de florescimento (75%)", rightX + rightW - 6, y + 7, {
    align: "right",
  });

  drawHexRadarChart(doc, rightX + rightW / 2, y + 42, 22, result);

  y += panelH + 8;

  // Horizontal Dimension Bars Infographic (All 6 Pillars)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(22, 32, 51);
  doc.text("Detalhamento por Pilar Cientifico (Escala 0 a 100)", margin, y);
  y += 5;

  for (const dim of result.dimensions) {
    const dimRgb = hexToRgb(dim.meta.colorHex);
    const dimZone = ZONE_LABELS[dim.zone];
    const rowH = 14.5;

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(232, 236, 242);
    doc.setLineWidth(0.25);
    doc.roundedRect(margin, y, contentW, rowH, 2, 2, "FD");

    // Pillar square badge
    doc.setFillColor(dimRgb[0], dimRgb[1], dimRgb[2]);
    doc.roundedRect(margin + 3, y + 3, 8.5, 8.5, 1.8, 1.8, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    doc.text(dim.key, margin + 7.25, y + 8.5, { align: "center" });

    // Title & Zone
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.8);
    doc.setTextColor(22, 32, 51);
    doc.text(dim.meta.label, margin + 15, y + 6);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.4);
    doc.setTextColor(100, 116, 139);
    const shortCopy = doc.splitTextToSize(dim.meta.zoneCopy[dim.zone], 95)[0];
    doc.text(shortCopy, margin + 15, y + 11.2);

    // Bar + Score right side
    const barX = margin + 114;
    const barW = 46;
    doc.setFillColor(236, 240, 245);
    doc.roundedRect(barX, y + 5.2, barW, 3.6, 1.5, 1.5, "F");
    doc.setFillColor(dimRgb[0], dimRgb[1], dimRgb[2]);
    doc.roundedRect(barX, y + 5.2, Math.max(2, (barW * dim.score) / 100), 3.6, 1.5, 1.5, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(22, 32, 51);
    doc.text(`${dim.score}%`, pageW - margin - 3, y + 6.5, { align: "right" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.8);
    const zRgb = hexToRgb(dimZone.hex);
    doc.setTextColor(zRgb[0], zRgb[1], zRgb[2]);
    doc.text(dimZone.label, pageW - margin - 3, y + 11.4, { align: "right" });

    y += rowH + 2.5;
  }

  // Page 1 Footer
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, pageH - 14, pageW - margin, pageH - 14);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `${INSTITUTE_BRAND.name} · ${INSTITUTE_BRAND.websiteDisplay} · ${INSTITUTE_BRAND.instagramHandle}`,
    margin,
    pageH - 9,
  );
  doc.text("Pagina 1 de 2", pageW - margin, pageH - 9, { align: "right" });

  // ═══════════════════════════════════════════════════════════════════════════
  // PAGE 2 — MICROPLANO 24-48H + TRILHA RECOMENDADA (MODULOS & 7 EIXOS) + INSTITUTO
  // ═══════════════════════════════════════════════════════════════════════════
  doc.addPage();

  // Subtle top bar on page 2
  doc.setFillColor(15, 118, 110);
  doc.rect(0, 0, pageW, 2.5, "F");

  y = 16;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(15, 118, 110);
  doc.text(`PLANO PERSONALIZADO PARA ${result.firstName.toUpperCase()}`, margin, y);

  y += 6.5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.setTextColor(22, 32, 51);
  doc.text("Microplano Pratico (Proximas 24 a 48 horas)", margin, y);

  y += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(
    "Acoes simples, sem sobrecarga, desenhadas para elevar os pilares de maior potencial de ganho:",
    margin,
    y,
  );
  y += 6;

  for (const [idx, item] of result.microplan24_48h.entries()) {
    const [r, g, b] = hexToRgb(item.colorHex);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(margin, y, contentW, 22, 2.5, 2.5, "FD");

    doc.setFillColor(r, g, b);
    doc.roundedRect(margin + 4, y + 4.5, 24, 6, 1.5, 1.5, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text(`ACAO 0${idx + 1} · ${item.dimensionKey}`, margin + 16, y + 8.6, {
      align: "center",
    });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(22, 32, 51);
    doc.text(item.dimensionLabel, margin + 32, y + 8.7);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);
    const actionLines = doc.splitTextToSize(item.action, contentW - 10);
    doc.text(actionLines, margin + 4, y + 15.5);

    y += 25.5;
  }

  // Correlated Modules (Ciência do Bem-Estar)
  y += 4;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(217, 107, 22);
  doc.text("PROGRAMA 01 · CIENCIA DO BEM-ESTAR EDUCACIONAL", margin, y);

  y += 5.5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(22, 32, 51);
  doc.text("Modulos e Praticas Correlacionadas ao Seu Mapa", margin, y);
  y += 6;

  for (const mod of result.recommendedModules) {
    doc.setFillColor(255, 251, 245);
    doc.setDrawColor(245, 225, 200);
    doc.roundedRect(margin, y, contentW, 23, 2.5, 2.5, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(22, 32, 51);
    doc.text(mod.title, margin + 5, y + 7.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    const reasonLines = doc.splitTextToSize(mod.reason, contentW - 10);
    doc.text(reasonLines, margin + 5, y + 13.5);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(15, 118, 110);
    doc.text(`Pratica recomendada no app: ${mod.toolLabel}`, margin + 5, y + 20);

    y += 26.5;
  }

  // Correlated Axes (Curso Ciência da Felicidade — 7 Eixos)
  y += 3;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(8, 145, 178);
  doc.text("PROGRAMA 02 · CURSO CIENCIA DA FELICIDADE (7 EIXOS)", margin, y);

  y += 5.5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(22, 32, 51);
  doc.text("Eixos de Estudo Recomendados para Voce", margin, y);
  y += 6;

  for (const axis of result.recommendedAxes) {
    doc.setFillColor(244, 250, 252);
    doc.setDrawColor(207, 232, 240);
    doc.roundedRect(margin, y, contentW, 20, 2.5, 2.5, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(22, 32, 51);
    doc.text(axis.title, margin + 5, y + 7.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    const axisReasonLines = doc.splitTextToSize(axis.reason, contentW - 10);
    doc.text(axisReasonLines, margin + 5, y + 13.5);

    y += 23.5;
  }

  // Methodological credit & Non-clinical safety note
  y += 1;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentW, 24, 2, 2, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.3);
  doc.setTextColor(15, 118, 110);
  doc.text("CREDITO METODOLOGICO & NOTA ETICA", margin + 4, y + 5);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.6);
  doc.setTextColor(71, 85, 105);
  const creditAndSafetyLines = doc.splitTextToSize(
    `${PERMA_METHODOLOGICAL_CREDIT.fullCredit} ${NON_CLINICAL_ESCALATION_NOTE}`,
    contentW - 8,
  );
  doc.text(creditAndSafetyLines, margin + 4, y + 9.5);

  // Official Institutional Proponent Box at bottom of Page 2
  const instY = pageH - 54;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, instY, contentW, 36, 3, 3, "FD");

  if (logoFullData) {
    // 1198x481 ratio ≈ 2.49
    doc.addImage(logoFullData, "PNG", margin + 5, instY + 6, 44, 17.7);
  }

  const textX = logoFullData ? margin + 54 : margin + 6;
  const textW = contentW - (textX - margin) - 5;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(22, 32, 51);
  doc.text(INSTITUTE_BRAND.name, textX, instY + 9);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  const missionLines = doc.splitTextToSize(INSTITUTE_BRAND.mission, textW);
  doc.text(missionLines, textX, instY + 14.5);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(15, 118, 110);
  doc.text(
    `Site: ${INSTITUTE_BRAND.websiteDisplay}  ·  Instagram: ${INSTITUTE_BRAND.instagramHandle}  ·  Equipe WhatsApp: ${INSTITUTE_BRAND.whatsappDisplay}`,
    textX,
    instY + 30.5,
  );

  // Page 2 Footer
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, pageH - 14, pageW - margin, pageH - 14);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Portal Oficial Minha Felicidade · ${result.itemCount} itens (${result.mode === "completo" ? "Diagnostico Completo" : "Modo Express"})`,
    margin,
    pageH - 9,
  );
  doc.text("Pagina 2 de 3", pageW - margin, pageH - 9, { align: "right" });

  // ═══════════════════════════════════════════════════════════════════════════
  // PAGE 3 — PROTOCOLO DE ATIVACAO DE 7 DIAS (PERMA+V · PRESCRICAO PERSONALIZADA)
  // ═══════════════════════════════════════════════════════════════════════════
  const protocol = result.sevenDayProtocol.primaryProtocol;
  const [protoR, protoG, protoB] = hexToRgb(protocol.colorHex);
  doc.addPage();

  doc.setFillColor(protoR, protoG, protoB);
  doc.rect(0, 0, pageW, 2.5, "F");

  let p3y = 16;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(protoR, protoG, protoB);
  doc.text(
    `PRESCRICAO COMPORTAMENTAL · PILAR DE MAIOR ALAVANCA (${protocol.pillar} · ${protocol.pillarNamePtBr.toUpperCase()})`,
    margin,
    p3y,
  );

  p3y += 6.5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(22, 32, 51);
  doc.text(protocol.protocolTitlePtBr, margin, p3y);

  p3y += 5.5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  const summaryLines = doc.splitTextToSize(result.sevenDayProtocol.summaryPtBr, contentW);
  doc.text(summaryLines, margin, p3y);
  p3y += summaryLines.length * 4 + 4;

  for (const step of protocol.days) {
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(margin, p3y, contentW, 25, 2.2, 2.2, "FD");

    doc.setFillColor(protoR, protoG, protoB);
    doc.roundedRect(margin + 3.5, p3y + 3.5, 18, 5.5, 1.2, 1.2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.2);
    doc.setTextColor(255, 255, 255);
    doc.text(`DIA 0${step.day}`, margin + 12.5, p3y + 7.2, { align: "center" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(22, 32, 51);
    doc.text(`${step.title} (${step.durationLabel})`, margin + 24.5, p3y + 7.3);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(51, 65, 85);
    const stepActionLines = doc.splitTextToSize(step.microActionPtBr, contentW - 8);
    doc.text(stepActionLines.slice(0, 2), margin + 3.5, p3y + 13);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.2);
    doc.setTextColor(100, 116, 139);
    doc.text(`Base: ${step.evidenceAnchor}`, margin + 3.5, p3y + 22.5);

    p3y += 27.5;
  }

  // PAA Rigor Box on Page 3
  doc.setFillColor(255, 251, 235);
  doc.setDrawColor(245, 158, 11);
  doc.roundedRect(margin, p3y + 1, contentW, 18, 2, 2, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(180, 83, 9);
  doc.text("PROTOCOLO ANTI-ALUCINACAO (PAA v2.0) & ESCOPO EDUCACIONAL", margin + 4, p3y + 6);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  const paaLines = doc.splitTextToSize(protocol.paaGuardrailNotePtBr, contentW - 8);
  doc.text(paaLines, margin + 4, p3y + 10.5);

  // Page 3 Footer
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, pageH - 14, pageW - margin, pageH - 14);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    "Portal Oficial Minha Felicidade · Protocolo de Ativacao de 7 Dias (PERMA+V)",
    margin,
    pageH - 9,
  );
  doc.text("Pagina 3 de 3", pageW - margin, pageH - 9, { align: "right" });

  const safeSlug = result.firstName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toLowerCase();
  doc.save(`pesquisa-bem-estar-estudantil-${safeSlug || "relatorio"}.pdf`);
}
