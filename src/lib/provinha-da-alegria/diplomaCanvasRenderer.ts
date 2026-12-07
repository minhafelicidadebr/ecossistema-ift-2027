/**
 * Renderizador Vetorial/Canvas 300 DPI do Diplominha de Prestígio (Pergaminho Guilloché + Prisma Solar)
 *
 * Produz um canvas A4 Paisagem de altíssima definição (2480 x 1754 px) com:
 * - Papel pergaminho marfim quente texturizado
 * - Moldura dupla geométrica guilloché dourada + 4 rosetas ornamentais nos cantos
 * - Filamento delicado Prisma Solar (#00C2CB -> #4EAD2B -> #FFBD0C -> #FEA917 -> #D71765)
 * - Marca-d'água circular central suave atrás do nome caligráfico
 * - Selo central 3D serrilhado em ouro polido brilhante "Empresa Amiga da Educação" com fita dupla de cetim
 * - Suporte nativo a Co-Branding Parceiros da Educação ("Oferecimento de [Escola / Parceiro]")
 * - Espaçamento impecável sem sobreposição de rodapé
 */

import { formatGradePtBr, type ProvinhaTrack } from "./provinhaEngine";

export interface DiplomaArtworkInput {
  readonly studentName: string;
  readonly track: ProvinhaTrack;
  readonly trackLabel: string;
  readonly moduleTitle: string;
  readonly axisNumber?: number;
  readonly gradeTen: number;
  readonly scorePercent: number;
  readonly xpEarned: number;
  readonly certificateCode: string;
  readonly issuedAtIso: string;
  readonly distinction: boolean;
  readonly partnerName?: string;
  readonly partnerCategory?: string;
  readonly partnerMonogram?: string;
}

const CANVAS_W = 2480;
const CANVAS_H = 1754;

function formatDatePtBr(iso: string): string {
  try {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

function drawPaperTexture(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  // Base luminous Fabriano cotton-parchment radial field (90% cleaner editorial ivory light)
  const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.42, 180, w * 0.5, h * 0.5, w * 0.74);
  bgGrad.addColorStop(0, "#FFFDF7");
  bgGrad.addColorStop(0.55, "#FAF4E7");
  bgGrad.addColorStop(0.86, "#F3E9D4");
  bgGrad.addColorStop(1, "#EAE0C8");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle top-center warm gallery spotlight glow behind crest and title
  const spotlight = ctx.createRadialGradient(w * 0.5, h * 0.28, 40, w * 0.5, h * 0.34, w * 0.46);
  spotlight.addColorStop(0, "rgba(255, 249, 232, 0.78)");
  spotlight.addColorStop(0.6, "rgba(255, 248, 228, 0.22)");
  spotlight.addColorStop(1, "rgba(255, 248, 228, 0)");
  ctx.fillStyle = spotlight;
  ctx.fillRect(0, 0, w, h);

  // Ultra-fine woven cotton-linen micro-grain (museum-grade printing texture)
  ctx.save();
  ctx.strokeStyle = "rgba(176, 140, 68, 0.024)";
  ctx.lineWidth = 1;
  for (let y = 0; y < h; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(176, 140, 68, 0.018)";
  for (let x = 0; x < w; x += 22) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Delicate organic cotton-rag fibers (deterministic, refined low-contrast elegance)
  ctx.strokeStyle = "rgba(168, 134, 66, 0.038)";
  ctx.lineWidth = 1.0;
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 480; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const len = 10 + rand() * 26;
    const angle = rand() * Math.PI;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    ctx.stroke();
  }
  ctx.restore();
}

function drawGuillocheBandHorizontal(
  ctx: CanvasRenderingContext2D,
  xStart: number,
  xEnd: number,
  yCenter: number,
  amplitude: number,
): void {
  const waves = 2;
  const step = 4;
  for (let wIdx = 0; wIdx < waves; wIdx++) {
    const phase = wIdx * Math.PI;
    ctx.beginPath();
    for (let x = xStart; x <= xEnd; x += step) {
      const t = (x - xStart) * 0.042;
      const y = yCenter + Math.sin(t + phase) * amplitude;
      if (x === xStart) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.beginPath();
    for (let x = xStart; x <= xEnd; x += step) {
      const t = (x - xStart) * 0.042;
      const y = yCenter + Math.sin(t + phase + Math.PI / 2) * (amplitude * 0.65);
      if (x === xStart) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

function drawGuillocheBandVertical(
  ctx: CanvasRenderingContext2D,
  yStart: number,
  yEnd: number,
  xCenter: number,
  amplitude: number,
): void {
  const waves = 2;
  const step = 4;
  for (let wIdx = 0; wIdx < waves; wIdx++) {
    const phase = wIdx * Math.PI;
    ctx.beginPath();
    for (let y = yStart; y <= yEnd; y += step) {
      const t = (y - yStart) * 0.042;
      const x = xCenter + Math.sin(t + phase) * amplitude;
      if (y === yStart) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.beginPath();
    for (let y = yStart; y <= yEnd; y += step) {
      const t = (y - yStart) * 0.042;
      const x = xCenter + Math.sin(t + phase + Math.PI / 2) * (amplitude * 0.65);
      if (y === yStart) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

function drawCornerRosette(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  startAngle: number,
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = "#B68E3B";
  ctx.fillStyle = "#C9A552";

  // Quarter-arc frame
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, 52, startAngle, startAngle + Math.PI / 2);
  ctx.stroke();

  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, 38, startAngle, startAngle + Math.PI / 2);
  ctx.stroke();

  // Radiating petals inside corner
  for (let i = 1; i <= 5; i++) {
    const a = startAngle + (i * Math.PI) / 12;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14);
    ctx.lineTo(Math.cos(a) * 46, Math.sin(a) * 46);
    ctx.stroke();
  }

  // Jewel dot
  const midA = startAngle + Math.PI / 4;
  ctx.beginPath();
  ctx.arc(Math.cos(midA) * 24, Math.sin(midA) * 24, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawOrnateFrame(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  const outer = 62;
  const bandW = 54;
  const inner = outer + bandW;

  const goldGrad = ctx.createLinearGradient(0, 0, w, h);
  goldGrad.addColorStop(0, "#B8903A");
  goldGrad.addColorStop(0.28, "#DFC174");
  goldGrad.addColorStop(0.55, "#A57C29");
  goldGrad.addColorStop(0.82, "#DFC174");
  goldGrad.addColorStop(1, "#9D7525");

  // Outer thick & thin border
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 4.5;
  ctx.strokeRect(outer, outer, w - outer * 2, h - outer * 2);

  ctx.lineWidth = 1.6;
  ctx.strokeRect(outer + 9, outer + 9, w - (outer + 9) * 2, h - (outer + 9) * 2);

  // Guilloché woven lattice inside border channel
  ctx.save();
  ctx.strokeStyle = "rgba(181, 141, 56, 0.44)";
  ctx.lineWidth = 1.5;
  drawGuillocheBandHorizontal(ctx, inner, w - inner, outer + bandW / 2, 16);
  drawGuillocheBandHorizontal(ctx, inner, w - inner, h - outer - bandW / 2, 16);
  drawGuillocheBandVertical(ctx, inner, h - inner, outer + bandW / 2, 16);
  drawGuillocheBandVertical(ctx, inner, h - inner, w - outer - bandW / 2, 16);
  ctx.restore();

  // Inner crisp double frame
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 3.2;
  ctx.strokeRect(inner, inner, w - inner * 2, h - inner * 2);

  ctx.lineWidth = 1.2;
  ctx.strokeStyle = "rgba(182, 142, 59, 0.52)";
  ctx.strokeRect(inner + 14, inner + 14, w - (inner + 14) * 2, h - (inner + 14) * 2);

  // Delicate Solar Prism signature filament tucked cleanly inside the top & bottom inner border
  const prismGrad = ctx.createLinearGradient(inner + 260, 0, w - inner - 260, 0);
  prismGrad.addColorStop(0, "rgba(0,194,203,0)");
  prismGrad.addColorStop(0.14, "#00C2CB");
  prismGrad.addColorStop(0.36, "#4EAD2B");
  prismGrad.addColorStop(0.55, "#FFBD0C");
  prismGrad.addColorStop(0.75, "#FEA917");
  prismGrad.addColorStop(0.9, "#D71765");
  prismGrad.addColorStop(1, "rgba(215,23,101,0)");

  ctx.save();
  ctx.strokeStyle = prismGrad;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(inner + 260, inner + 14);
  ctx.lineTo(w - inner - 260, inner + 14);
  ctx.stroke();

  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(inner + 360, h - inner - 14);
  ctx.lineTo(w - inner - 360, h - inner - 14);
  ctx.stroke();
  ctx.restore();

  // 4 Corner Rosettes
  drawCornerRosette(ctx, inner + 14, inner + 14, 0);
  drawCornerRosette(ctx, w - inner - 14, inner + 14, Math.PI / 2);
  drawCornerRosette(ctx, w - inner - 14, h - inner - 14, Math.PI);
  drawCornerRosette(ctx, inner + 14, h - inner - 14, Math.PI * 1.5);
}

function drawCentralWatermark(ctx: CanvasRenderingContext2D, cx: number, cy: number): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = "rgba(186, 149, 68, 0.14)";
  ctx.lineWidth = 2;

  // Concentric woven guilloché ring
  const rOuter = 430;
  const rInner = 398;
  ctx.beginPath();
  ctx.arc(0, 0, rOuter, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, rInner, 0, Math.PI * 2);
  ctx.stroke();

  const petals = 72;
  ctx.beginPath();
  for (let i = 0; i <= petals * 4; i++) {
    const a = (i / (petals * 4)) * Math.PI * 2;
    const r = (rOuter + rInner) / 2 + Math.sin(a * petals) * 14;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Soft solar sunburst crest in center
  ctx.strokeStyle = "rgba(186, 149, 68, 0.08)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 90, Math.sin(a) * 90);
    ctx.lineTo(Math.cos(a) * 280, Math.sin(a) * 280);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCurvedArcText(
  ctx: CanvasRenderingContext2D,
  text: string,
  radius: number,
  centerAngle: number,
  angleStep: number,
  bottomArc = false,
): void {
  const chars = Array.from(text);
  const totalSpan = (chars.length - 1) * angleStep;
  const startAngle = bottomArc ? centerAngle + totalSpan / 2 : centerAngle - totalSpan / 2;

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (let i = 0; i < chars.length; i++) {
    const a = bottomArc ? startAngle - i * angleStep : startAngle + i * angleStep;
    ctx.save();
    ctx.rotate(a);
    if (bottomArc) {
      ctx.translate(0, radius);
      ctx.fillText(chars[i], 0, 0);
    } else {
      ctx.translate(0, -radius);
      ctx.fillText(chars[i], 0, 0);
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawEmbossedGoldSeal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  monogram: string,
  hasPartner: boolean,
): void {
  ctx.save();
  ctx.translate(cx, cy);

  // 1. Twin luxurious satin ribbons with silk fold highlights & woven gold trim
  ctx.save();
  ctx.shadowColor = "rgba(38, 25, 8, 0.28)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;

  // Left silk ribbon (deep teal-navy & warm gold edge matching Institute palette)
  const ribGradL = ctx.createLinearGradient(-74, 34, -2, 180);
  ribGradL.addColorStop(0, "#0A3F47");
  ribGradL.addColorStop(0.42, "#136570");
  ribGradL.addColorStop(0.75, "#0B464F");
  ribGradL.addColorStop(1, "#072B31");
  ctx.fillStyle = ribGradL;
  ctx.beginPath();
  ctx.moveTo(-54, 34);
  ctx.lineTo(-4, 34);
  ctx.lineTo(-20, 184);
  ctx.lineTo(-46, 158);
  ctx.lineTo(-74, 178);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#E5C166";
  ctx.lineWidth = 2.6;
  ctx.stroke();

  // Right silk ribbon
  const ribGradR = ctx.createLinearGradient(2, 34, 74, 180);
  ribGradR.addColorStop(0, "#0A3F47");
  ribGradR.addColorStop(0.42, "#136570");
  ribGradR.addColorStop(0.75, "#0B464F");
  ribGradR.addColorStop(1, "#072B31");
  ctx.fillStyle = ribGradR;
  ctx.beginPath();
  ctx.moveTo(4, 34);
  ctx.lineTo(54, 34);
  ctx.lineTo(74, 178);
  ctx.lineTo(46, 158);
  ctx.lineTo(20, 184);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#E5C166";
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.restore();

  // 2. 3D Extruded Bronze-Gold Coin Depth Base (creates tactile 3D thickness)
  const teeth = 36;
  const rOuter = 112;
  const rValley = 101;

  const traceScallopedPath = (offsetY = 0, scale = 1) => {
    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i / (teeth * 2)) * Math.PI * 2;
      const r = (i % 2 === 0 ? rOuter : rValley) * scale;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r + offsetY;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  };

  ctx.save();
  ctx.shadowColor = "rgba(62, 38, 4, 0.36)";
  ctx.shadowBlur = 26;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = "#7D5410";
  traceScallopedPath(6, 1);
  ctx.fill();
  ctx.restore();

  // 3. Brilliant 24k Polished Gold Scalloped Face (Multi-Stop Metallic Shimmer)
  const foilGrad = ctx.createLinearGradient(-112, -112, 112, 112);
  foilGrad.addColorStop(0, "#FFF7D6");
  foilGrad.addColorStop(0.18, "#F2CF6E");
  foilGrad.addColorStop(0.36, "#C49128");
  foilGrad.addColorStop(0.52, "#FFF3BF");
  foilGrad.addColorStop(0.72, "#B27E1B");
  foilGrad.addColorStop(0.88, "#F4D57A");
  foilGrad.addColorStop(1, "#8E600E");

  ctx.fillStyle = foilGrad;
  traceScallopedPath(0, 1);
  ctx.fill();

  // Specular top-left bevel edge highlight
  ctx.strokeStyle = "rgba(255, 252, 232, 0.85)";
  ctx.lineWidth = 2.2;
  traceScallopedPath(0, 0.985);
  ctx.stroke();

  // 4. Recessed Engraved Gold Ring Channel for Curved Typography
  const ringGrad = ctx.createRadialGradient(-24, -28, 12, 0, 0, 96);
  ringGrad.addColorStop(0, "#FCE8A4");
  ringGrad.addColorStop(0.55, "#D9AC44");
  ringGrad.addColorStop(0.85, "#A87718");
  ringGrad.addColorStop(1, "#7F540B");
  ctx.fillStyle = ringGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 92, 0, Math.PI * 2);
  ctx.fill();

  // Fine Solar Prism micro-filament ring nestled on the rim
  const prismRing = ctx.createLinearGradient(-90, -90, 90, 90);
  prismRing.addColorStop(0, "#00C2CB");
  prismRing.addColorStop(0.32, "#4EAD2B");
  prismRing.addColorStop(0.58, "#FFBD0C");
  prismRing.addColorStop(1, "#D71765");
  ctx.strokeStyle = prismRing;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, 93.5, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp inner highlight circle framing the curved lettering
  ctx.strokeStyle = "#FFF4CA";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, 0, 88.5, 0, Math.PI * 2);
  ctx.stroke();

  // 5. Curved Rim Typography: "EMPRESA AMIGA DA EDUCAÇÃO" (top) & "PARCEIRO OFICIAL · IFT" (bottom)
  ctx.fillStyle = "#4A2E03";
  ctx.font = "800 13.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  drawCurvedArcText(
    ctx,
    hasPartner ? "• EMPRESA AMIGA DA EDUCAÇÃO •" : "• SELO EXCELÊNCIA EM BEM-ESTAR •",
    75.5,
    0,
    0.102,
    false,
  );

  ctx.font = "700 11.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  drawCurvedArcText(
    ctx,
    hasPartner ? "PARCEIRO CERTIFICADO · IFT" : "INSTITUTO FELICIDADE PARA TODOS",
    76,
    0,
    0.095,
    true,
  );

  // 6. Raised 3D Polished Gold Dome Medallion Center
  ctx.save();
  ctx.shadowColor = "rgba(74, 46, 3, 0.35)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;

  const domeGrad = ctx.createRadialGradient(-20, -24, 6, 0, 0, 62);
  domeGrad.addColorStop(0, "#FFFBE6");
  domeGrad.addColorStop(0.28, "#FCE598");
  domeGrad.addColorStop(0.62, "#D8A83B");
  domeGrad.addColorStop(0.88, "#9E6D14");
  domeGrad.addColorStop(1, "#784F09");
  ctx.fillStyle = domeGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 60, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Double inner engraved coin ring
  ctx.strokeStyle = "#FFF6D1";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(110, 72, 8, 0.65)";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(0, 0, 51, 0, Math.PI * 2);
  ctx.stroke();

  // Diagonal 3D specular light reflection sheen clipped inside central dome
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, 55, 0, Math.PI * 2);
  ctx.clip();
  const sheenGrad = ctx.createLinearGradient(-58, -58, 58, 58);
  sheenGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
  sheenGrad.addColorStop(0.36, "rgba(255, 255, 255, 0.48)");
  sheenGrad.addColorStop(0.46, "rgba(255, 255, 255, 0.14)");
  sheenGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = sheenGrad;
  ctx.fillRect(-60, -60, 120, 120);
  ctx.restore();

  // Center Embossed Monogram (engraved hot-stamping depth)
  const monoText = monogram.slice(0, 4).toUpperCase();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "700 34px Georgia, 'Times New Roman', serif";
  ctx.fillStyle = "rgba(255, 251, 224, 0.85)";
  ctx.fillText(monoText, 1.5, -4.5);
  ctx.fillStyle = "#4A2E03";
  ctx.fillText(monoText, 0, -6);

  // Subtle horizontal separator + "SELO 3D" / "VERIFICADO" micro-label
  ctx.strokeStyle = "rgba(92, 58, 6, 0.5)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-26, 12);
  ctx.lineTo(26, 12);
  ctx.stroke();

  ctx.fillStyle = "#5A3805";
  ctx.font = "800 10.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(hasPartner ? "AMIGA EDUCAÇÃO" : "VERIFICADO IFT", 0, 25);

  ctx.restore();
}

function drawSpacedCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  y: number,
  letterSpacing: number,
): void {
  const chars = Array.from(text);
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalWidth =
    widths.reduce((acc, w) => acc + w, 0) + Math.max(0, chars.length - 1) * letterSpacing;
  let x = cx - totalWidth / 2;
  ctx.textAlign = "left";
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], x, y);
    x += widths[i] + letterSpacing;
  }
  ctx.textAlign = "center";
}

function drawTopCrest(ctx: CanvasRenderingContext2D, cx: number, cy: number): void {
  ctx.save();
  ctx.translate(cx, cy);

  // Subtle luminous 5-petal prism halo above serif monogram
  const petals = [
    { angle: -0.9, color: "#00C2CB" },
    { angle: -0.45, color: "#4EAD2B" },
    { angle: 0, color: "#FFBD0C" },
    { angle: 0.45, color: "#FEA917" },
    { angle: 0.9, color: "#D71765" },
  ];
  for (const p of petals) {
    ctx.save();
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.ellipse(0, -38, 6.5, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Gold monogram
  const goldGrad = ctx.createLinearGradient(-44, -20, 44, 24);
  goldGrad.addColorStop(0, "#9E7626");
  goldGrad.addColorStop(0.5, "#DFC06E");
  goldGrad.addColorStop(1, "#8D661C");
  ctx.fillStyle = goldGrad;
  ctx.font = "700 44px Georgia, 'Times New Roman', serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("IFT", 0, 4);

  ctx.restore();
}

export function renderDiplomaToCanvas(data: DiplomaArtworkInput): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Contexto 2D do Canvas indisponível.");
  }

  const cx = CANVAS_W / 2;

  // 1. Textured Ivory Parchment Paper
  drawPaperTexture(ctx, CANVAS_W, CANVAS_H);

  // 2. Ornate Woven Gold Guilloché Frame + Corner Rosettes + Solar Prism Micro-Filament
  drawOrnateFrame(ctx, CANVAS_W, CANVAS_H);

  // 3. Soft Circular Guilloché Crest Watermark behind the name
  drawCentralWatermark(ctx, cx, 900);

  // 4. Top Crest Emblem + Institutional Kicker
  drawTopCrest(ctx, cx, 232);

  ctx.fillStyle = "#5B4A2D";
  ctx.font = "700 26px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  drawSpacedCenteredText(
    ctx,
    "INSTITUTO FELICIDADE PARA TODOS  ·  ECOSSISTEMA MINHA FELICIDADE",
    cx,
    308,
    4.5,
  );

  // 5. Monumental Hot-Stamped Metallic Gold Serif Display Title ("DIPLOMINHA")
  ctx.font = "600 108px Georgia, 'Times New Roman', serif";
  // Recessed hot-stamping shadow
  ctx.fillStyle = "rgba(110, 74, 14, 0.28)";
  drawSpacedCenteredText(ctx, "DIPLOMINHA", cx + 2, 446.5, 24);
  // Specular top bevel highlight
  ctx.fillStyle = "rgba(255, 250, 225, 0.85)";
  drawSpacedCenteredText(ctx, "DIPLOMINHA", cx - 1, 442.8, 24);
  // Multi-stop burnished 24k gold gradient face
  const titleGrad = ctx.createLinearGradient(cx - 480, 355, cx + 480, 470);
  titleGrad.addColorStop(0, "#8E6316");
  titleGrad.addColorStop(0.22, "#DFBE65");
  titleGrad.addColorStop(0.42, "#A8791E");
  titleGrad.addColorStop(0.58, "#F5DC8A");
  titleGrad.addColorStop(0.78, "#B48422");
  titleGrad.addColorStop(1, "#875D13");
  ctx.fillStyle = titleGrad;
  drawSpacedCenteredText(ctx, "DIPLOMINHA", cx, 444, 24);

  // Refined italic subtitle
  ctx.fillStyle = "#4A3E2A";
  ctx.font = "italic 400 44px Georgia, 'Times New Roman', serif";
  ctx.textAlign = "center";
  ctx.fillText(
    data.distinction
      ? "de participação educativa · aprovação com distinção"
      : "de participação educativa · Provinha da Alegria",
    cx,
    514,
  );

  // Ornamental gold hairline with center diamond
  ctx.save();
  ctx.strokeStyle = "#C5A04C";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx - 320, 566);
  ctx.lineTo(cx - 24, 566);
  ctx.moveTo(cx + 24, 566);
  ctx.lineTo(cx + 320, 566);
  ctx.stroke();

  ctx.fillStyle = "#C5A04C";
  ctx.beginPath();
  ctx.arc(cx - 320, 566, 5.5, 0, Math.PI * 2);
  ctx.arc(cx + 320, 566, 5.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx, 554);
  ctx.lineTo(cx + 12, 566);
  ctx.lineTo(cx, 578);
  ctx.lineTo(cx - 12, 566);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 6. Recipient Block ("CONFERIDO A" + Large Calligraphic Name)
  ctx.fillStyle = "#5B4A2D";
  ctx.font = "700 25px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  drawSpacedCenteredText(ctx, "CONFERIDO COM ALEGRIA A", cx, 646, 5.5);

  const safeName = data.studentName.trim() || "Estudante do Florescimento";
  let nameFontSize = 114;
  ctx.font = `italic 600 ${nameFontSize}px Georgia, 'Times New Roman', serif`;
  while (ctx.measureText(safeName).width > 1680 && nameFontSize > 58) {
    nameFontSize -= 4;
    ctx.font = `italic 600 ${nameFontSize}px Georgia, 'Times New Roman', serif`;
  }
  ctx.fillStyle = "#1E1912";
  ctx.textAlign = "center";
  ctx.fillText(safeName, cx, 780);

  // Crisp gold underline below recipient name
  const lineHalf = Math.min(620, Math.max(380, ctx.measureText(safeName).width * 0.62));
  ctx.strokeStyle = "#C5A04C";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(cx - lineHalf, 822);
  ctx.lineTo(cx + lineHalf, 822);
  ctx.stroke();

  // 7. Editorial Achievement Body
  ctx.fillStyle = "#3E3424";
  ctx.font = "400 35px Georgia, 'Times New Roman', serif";
  ctx.fillText(
    `Participou com aprovação da jornada ${data.trackLabel}, concluindo a Provinha da Alegria.`,
    cx,
    892,
  );

  const moduleDisplay = data.axisNumber
    ? `Tema: Eixo 0${data.axisNumber} · ${data.moduleTitle}`
    : `Tema: ${data.moduleTitle}`;
  ctx.fillStyle = "#1A1610";
  ctx.font = "700 38px Georgia, 'Times New Roman', serif";
  ctx.fillText(moduleDisplay, cx, 956);

  // Clean unboxed typographic merit & code line (no clunky boxes!)
  ctx.fillStyle = "#0B6E75";
  ctx.font = "700 27px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(
    `Nota ${formatGradePtBr(data.gradeTen)} / 10 (${data.scorePercent}%)   ·   +${data.xpEarned} XP & +1 Passe   ·   Código ${data.certificateCode}`,
    cx,
    1026,
  );

  // Optional Partner of Education / School Co-Branding line
  const hasPartner =
    Boolean(data.partnerName?.trim()) &&
    data.partnerName?.trim() !== "Instituto Felicidade para Todos";

  if (hasPartner) {
    ctx.fillStyle = "#8C5A12";
    ctx.font = "600 26px Georgia, 'Times New Roman', serif";
    ctx.fillText(
      `Oferecimento especial: ${data.partnerName}  ·  ${data.partnerCategory ?? "Parceiro da Educação"}`,
      cx,
      1088,
    );
  }

  // 8. Centerpiece 3D Bright-Gold Scalloped Seal ("Empresa Amiga da Educação") with Satin Ribbon
  drawEmbossedGoldSeal(ctx, cx, 1280, data.partnerMonogram || "IFT", hasPartner);

  // 9. Symmetrical Left & Right Signature/Date Columns flanking the Gold Seal
  const sigLineY = 1326;
  const leftCx = 600;
  const rightCx = CANVAS_W - 600;

  ctx.strokeStyle = "#C5A04C";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(leftCx - 245, sigLineY);
  ctx.lineTo(leftCx + 245, sigLineY);
  ctx.moveTo(rightCx - 245, sigLineY);
  ctx.lineTo(rightCx + 245, sigLineY);
  ctx.stroke();

  // Left: Date
  ctx.fillStyle = "#241D13";
  ctx.font = "400 32px Georgia, 'Times New Roman', serif";
  ctx.fillText(formatDatePtBr(data.issuedAtIso), leftCx, sigLineY - 22);

  ctx.fillStyle = "#6C5B3D";
  ctx.font = "700 21px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  drawSpacedCenteredText(ctx, "DATA DE EMISSÃO", leftCx, sigLineY + 42, 4.5);

  // Right: Organization / Partner of Education Co-Branding
  ctx.fillStyle = "#241D13";
  ctx.font = "400 32px Georgia, 'Times New Roman', serif";
  ctx.fillText(
    hasPartner ? (data.partnerName as string) : "Instituto Felicidade para Todos",
    rightCx,
    sigLineY - 22,
  );

  ctx.fillStyle = "#6C5B3D";
  ctx.font = "700 21px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  drawSpacedCenteredText(
    ctx,
    hasPartner ? "PARCEIRO OFERECEDOR · IFT" : "ORGANIZAÇÃO · PROGRAMA PAA",
    rightCx,
    sigLineY + 42,
    4,
  );

  // 10. Clean bottom disclosure well inside inner frame (zero overlap!)
  ctx.fillStyle = "#76674C";
  ctx.font = "400 21px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  const disclosure =
    data.track === "bem-estar"
      ? "Reconhecimento educacional independente do Instituto Felicidade para Todos, inspirado na ciência aberta do bem-estar — sem vínculo institucional oficial com a Yale University. LGPD Art. 14."
      : "Reconhecimento educacional de conclusão de módulo do Instituto Felicidade para Todos. XPs e Passes integram o Clube de Experiências & Parceiros da Educação.";
  ctx.fillText(disclosure, cx, 1558);

  return canvas;
}
