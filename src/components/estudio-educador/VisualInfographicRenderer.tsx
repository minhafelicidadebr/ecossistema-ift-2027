import { useState } from "react";
import { Check, Copy, Download, Maximize2, Palette, Sparkles, X } from "lucide-react";
import {
  INFOGRAPHIC_ORIENTATIONS,
  INFOGRAPHIC_STYLES,
  type InfographicOrientation,
  type InfographicVisualStyleId,
  type VisualInfographicData,
} from "@/lib/estudio-educador/infographicStylePresets";
import { INFOGRAPHIC_STYLE_ART } from "@/components/estudio-educador/infographicStyleArt";

interface VisualInfographicRendererProps {
  data: VisualInfographicData;
  styleId: InfographicVisualStyleId;
  orientation: InfographicOrientation;
  onChangeStyle?: (style: InfographicVisualStyleId) => void;
  onChangeOrientation?: (orientation: InfographicOrientation) => void;
  compactToolbar?: boolean;
}

const PILLAR_COLORS = ["#0F766E", "#D96B16", "#2563EB", "#BE185D", "#15803D"];

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
      if (lines.length >= maxLines) break;
    } else {
      current = test;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function exportInfographicPosterPng(
  data: VisualInfographicData,
  styleId: InfographicVisualStyleId,
  orientation: InfographicOrientation,
) {
  const dims =
    INFOGRAPHIC_ORIENTATIONS.find((o) => o.id === orientation) ?? INFOGRAPHIC_ORIENTATIONS[0];
  const W = dims.width;
  const H = dims.height;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isDark = false;
  const palettes: Record<
    InfographicVisualStyleId,
    {
      bg: string;
      cardBg: string;
      cardBorder: string;
      titleColor: string;
      bodyColor: string;
      mutedColor: string;
      accent: string;
      secondary: string;
      bannerBg: string;
    }
  > = {
    minimalista: {
      bg: "#FAF8F3",
      cardBg: "#FFFFFF",
      cardBorder: "#E5DEC9",
      titleColor: "#0F172A",
      bodyColor: "#334155",
      mutedColor: "#64748B",
      accent: "#0F766E",
      secondary: "#D96B16",
      bannerBg: "#E6F4F1",
    },
    argila_3d: {
      bg: "#FDF6EC",
      cardBg: "#FFFDF9",
      cardBorder: "#F0D9C0",
      titleColor: "#2B1E16",
      bodyColor: "#4A3A30",
      mutedColor: "#7C6456",
      accent: "#0F766E",
      secondary: "#D71765",
      bannerBg: "#FFF2DF",
    },
    aquarela: {
      bg: "#FFFDF8",
      cardBg: "rgba(255,255,255,0.94)",
      cardBorder: "#D4ECE8",
      titleColor: "#132A2E",
      bodyColor: "#334E52",
      mutedColor: "#5C7A7E",
      accent: "#0F766E",
      secondary: "#D71765",
      bannerBg: "#E8F7F5",
    },
    caderno_esboco: {
      bg: "#FFFDF4",
      cardBg: "#FFFFFF",
      cardBorder: "#1E293B",
      titleColor: "#0F172A",
      bodyColor: "#1E293B",
      mutedColor: "#475569",
      accent: "#0F766E",
      secondary: "#FFBD0C",
      bannerBg: "#FEF9C3",
    },
    isometrico: {
      bg: "#F4F9F9",
      cardBg: "#FFFFFF",
      cardBorder: "#CBE2E2",
      titleColor: "#0F172A",
      bodyColor: "#334155",
      mutedColor: "#52667A",
      accent: "#0F766E",
      secondary: "#FFBD0C",
      bannerBg: "#E6F5F5",
    },
    revista_cientifica: {
      bg: "#FFFFFF",
      cardBg: "#F8FAFC",
      cardBorder: "#CBD5E1",
      titleColor: "#0F172A",
      bodyColor: "#1E293B",
      mutedColor: "#475569",
      accent: "#0F172A",
      secondary: "#D97706",
      bannerBg: "#FEF3C7",
    },
  };

  const p = palettes[styleId];
  const pad = Math.round(W * 0.055);
  const innerW = W - pad * 2;

  // Base background
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, W, H);

  // Decorative background artwork per style
  if (styleId === "aquarela") {
    const g1 = ctx.createRadialGradient(W * 0.12, H * 0.1, 20, W * 0.12, H * 0.1, W * 0.38);
    g1.addColorStop(0, "rgba(13, 148, 136, 0.16)");
    g1.addColorStop(1, "rgba(13, 148, 136, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(W * 0.88, H * 0.82, 20, W * 0.88, H * 0.82, W * 0.4);
    g2.addColorStop(0, "rgba(219, 39, 119, 0.12)");
    g2.addColorStop(1, "rgba(219, 39, 119, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);
  } else if (styleId === "caderno_esboco") {
    ctx.fillStyle = "rgba(148, 163, 184, 0.32)";
    for (let gx = 28; gx < W; gx += 28) {
      for (let gy = 28; gy < H; gy += 28) {
        ctx.beginPath();
        ctx.arc(gx, gy, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (styleId === "isometrico") {
    ctx.strokeStyle = "rgba(45, 212, 191, 0.08)";
    ctx.lineWidth = 1;
    for (let x = -H; x < W + H; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + H, H);
      ctx.stroke();
    }
  } else if (styleId === "revista_cientifica") {
    ctx.fillStyle = "#0F172A";
    ctx.fillRect(0, 0, W, 18);
    ctx.fillStyle = "#FFBD0C";
    ctx.fillRect(0, 18, W, 6);
  } else {
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, "#0F766E");
    grad.addColorStop(0.5, "#F59E0B");
    grad.addColorStop(1, "#D96B16");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, 10);
  }

  let cursorY = pad + (styleId === "revista_cientifica" ? 18 : 10);

  // Header eyebrow
  ctx.font = "700 16px system-ui, -apple-system, sans-serif";
  ctx.fillStyle = p.accent;
  ctx.fillText("INSTITUTO FELICIDADE PARA TODOS · INFOGRÁFICO VISUAL", pad, cursorY);
  cursorY += 34;

  // Hero stat box (right) + Title (left)
  const hasHeroStat = Boolean(data.heroStat);
  const titleMaxW = hasHeroStat ? innerW * 0.7 : innerW;

  ctx.font = `700 ${orientation === "landscape" ? 40 : 46}px Georgia, serif`;
  ctx.fillStyle = p.titleColor;
  const titleLines = wrapCanvasText(ctx, data.title, titleMaxW, 3);
  const titleStartY = cursorY;
  for (const line of titleLines) {
    ctx.fillText(line, pad, cursorY);
    cursorY += orientation === "landscape" ? 48 : 54;
  }

  if (hasHeroStat && data.heroStat) {
    const boxW = Math.round(innerW * 0.25);
    const boxH = Math.max(106, titleLines.length * 48 + 20);
    const boxX = pad + innerW - boxW;
    const boxY = titleStartY - 36;
    drawRoundedRect(ctx, boxX, boxY, boxW, boxH, styleId === "argila_3d" ? 26 : 16);
    ctx.fillStyle = p.bannerBg;
    ctx.fill();
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = "700 40px Georgia, serif";
    ctx.fillStyle = p.accent;
    ctx.fillText(data.heroStat, boxX + 20, boxY + 52);

    ctx.font = "600 15px system-ui, -apple-system, sans-serif";
    ctx.fillStyle = p.bodyColor;
    const statLabelLines = wrapCanvasText(
      ctx,
      data.heroStatLabel || "Destaque científico",
      boxW - 36,
      2,
    );
    statLabelLines.forEach((sl, idx) => {
      ctx.fillText(sl, boxX + 20, boxY + 78 + idx * 19);
    });
  }

  // Subtitle + Executive Lead
  ctx.font = "600 20px system-ui, -apple-system, sans-serif";
  ctx.fillStyle = p.secondary;
  const subLines = wrapCanvasText(ctx, data.subtitle, innerW, 2);
  for (const sl of subLines) {
    ctx.fillText(sl, pad, cursorY);
    cursorY += 26;
  }
  cursorY += 8;

  ctx.font = "400 18px system-ui, -apple-system, sans-serif";
  ctx.fillStyle = p.bodyColor;
  const leadLines = wrapCanvasText(ctx, data.executiveLead, innerW, 3);
  for (const ll of leadLines) {
    ctx.fillText(ll, pad, cursorY);
    cursorY += 25;
  }
  cursorY += 22;

  // Sections Grid
  const sections = data.sections.slice(0, 4);
  const cols = orientation === "landscape" ? Math.min(sections.length, 4) : 2;
  const rows = Math.ceil(sections.length / cols);
  const gap = 22;
  const footerReserve = 175;
  const availableH = Math.max(240, H - cursorY - footerReserve - pad);
  const cardW = (innerW - gap * (cols - 1)) / cols;
  const cardH = (availableH - gap * (rows - 1)) / rows;

  sections.forEach((sec, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = pad + col * (cardW + gap);
    const y = cursorY + row * (cardH + gap);
    const pillarColor = PILLAR_COLORS[idx % PILLAR_COLORS.length];

    // Shadow for clay/sketch styles
    if (styleId === "argila_3d") {
      ctx.save();
      ctx.shadowColor = "rgba(180, 110, 60, 0.16)";
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 8;
      drawRoundedRect(ctx, x, y, cardW, cardH, 26);
      ctx.fillStyle = p.cardBg;
      ctx.fill();
      ctx.restore();
    } else if (styleId === "caderno_esboco") {
      drawRoundedRect(ctx, x + 5, y + 5, cardW, cardH, 12);
      ctx.fillStyle = "rgba(15, 23, 42, 0.14)";
      ctx.fill();
    }

    drawRoundedRect(ctx, x, y, cardW, cardH, styleId === "argila_3d" ? 26 : 16);
    ctx.fillStyle = p.cardBg;
    ctx.fill();
    ctx.strokeStyle = styleId === "caderno_esboco" ? "#1E293B" : p.cardBorder;
    ctx.lineWidth = styleId === "caderno_esboco" ? 2.2 : 1.5;
    ctx.stroke();

    // Accent strip inside top of card
    ctx.fillStyle = isDark ? p.accent : pillarColor;
    drawRoundedRect(ctx, x + 20, y + 18, 44, 6, 3);
    ctx.fill();

    let cy = y + 48;
    ctx.font = "700 14px system-ui, -apple-system, sans-serif";
    ctx.fillStyle = isDark ? p.secondary : pillarColor;
    const tagText = sec.highlightStat ? `${sec.tag} · ${sec.highlightStat}` : sec.tag;
    ctx.fillText(tagText.toUpperCase(), x + 20, cy);
    cy += 28;

    ctx.font = "700 21px Georgia, serif";
    ctx.fillStyle = p.titleColor;
    const headLines = wrapCanvasText(ctx, sec.heading, cardW - 40, 2);
    for (const hl of headLines) {
      ctx.fillText(hl, x + 20, cy);
      cy += 26;
    }
    cy += 4;

    ctx.font = "400 15px system-ui, -apple-system, sans-serif";
    ctx.fillStyle = p.bodyColor;
    const sumLines = wrapCanvasText(ctx, sec.summary, cardW - 40, 3);
    for (const sml of sumLines) {
      ctx.fillText(sml, x + 20, cy);
      cy += 20;
    }
    cy += 10;

    sec.items.slice(0, 3).forEach((item) => {
      if (cy > y + cardH - 22) return;
      ctx.fillStyle = isDark ? p.accent : pillarColor;
      ctx.beginPath();
      ctx.arc(x + 26, cy - 5, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = "500 14px system-ui, -apple-system, sans-serif";
      ctx.fillStyle = p.bodyColor;
      const itemLines = wrapCanvasText(ctx, item, cardW - 56, 2);
      itemLines.forEach((il) => {
        if (cy <= y + cardH - 16) {
          ctx.fillText(il, x + 38, cy);
          cy += 19;
        }
      });
      cy += 4;
    });
  });

  // Micro-practice 60s banner
  const practiceY = H - pad - 145;
  drawRoundedRect(ctx, pad, practiceY, innerW, 92, styleId === "argila_3d" ? 24 : 16);
  ctx.fillStyle = p.bannerBg;
  ctx.fill();
  ctx.strokeStyle = p.accent;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.font = "700 14px system-ui, -apple-system, sans-serif";
  ctx.fillStyle = p.accent;
  ctx.fillText("PRÁTICA RÁPIDA DE 60 SEGUNDOS PARA A SALA DE AULA", pad + 22, practiceY + 28);

  ctx.font = "500 16px system-ui, -apple-system, sans-serif";
  ctx.fillStyle = p.titleColor;
  const practiceLines = wrapCanvasText(ctx, data.microPractice60s, innerW - 44, 2);
  practiceLines.forEach((pl, idx) => {
    ctx.fillText(pl, pad + 22, practiceY + 54 + idx * 22);
  });

  // Citations Footer
  ctx.font = "500 13px system-ui, -apple-system, sans-serif";
  ctx.fillStyle = p.mutedColor;
  const citeLine = `Fontes científicas: ${data.citations.slice(0, 3).join(" · ")}`;
  ctx.fillText(wrapCanvasText(ctx, citeLine, innerW, 1)[0] || citeLine, pad, H - pad - 18);

  const link = document.createElement("a");
  const slug = data.title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 42);
  link.download = `infografico-${slug || "estudio"}-${styleId}.png`;
  link.href = canvas.toDataURL("image/png");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function InfographicPosterSurface({
  data,
  styleId,
  orientation,
}: {
  data: VisualInfographicData;
  styleId: InfographicVisualStyleId;
  orientation: InfographicOrientation;
}) {
  const gridCols =
    orientation === "landscape"
      ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-4"
      : "grid-cols-1 md:grid-cols-2";

  const containerStyleMap: Record<InfographicVisualStyleId, string> = {
    minimalista: "bg-[#FAF8F3] text-[#0F172A] border-[#DFD7C8]",
    argila_3d:
      "bg-gradient-to-br from-[#FDF4EA] via-[#FFF8F0] to-[#F6EFE6] text-[#2B1E16] border-[#EED3B6]",
    aquarela:
      "bg-[radial-gradient(circle_at_12%_12%,rgba(13,148,136,0.12),transparent_42%),radial-gradient(circle_at_88%_86%,rgba(219,39,119,0.10),transparent_42%),linear-gradient(180deg,#FFFDF9,#F8FCFB)] text-[#132A2E] border-[#CBE5E2]",
    caderno_esboco:
      "bg-[#FFFDF4] text-[#0F172A] border-[#1E293B] border-2 [background-image:radial-gradient(#cbd5e1_1.2px,transparent_1.2px)] [background-size:20px_20px]",
    isometrico:
      "bg-[#0B1324] text-white border-[#223659] [background-image:linear-gradient(135deg,rgba(45,212,191,0.06)_25%,transparent_25%,transparent_50%,rgba(45,212,191,0.06)_50%,rgba(45,212,191,0.06)_75%,transparent_75%,transparent)] [background-size:36px_36px]",
    revista_cientifica: "bg-white text-[#0F172A] border-[#CBD5E1]",
  };

  const cardStyleMap: Record<InfographicVisualStyleId, string> = {
    minimalista: "rounded-2xl bg-white border border-[#E5DEC9]",
    argila_3d:
      "rounded-[1.65rem] bg-[#FFFDF9] border border-[#F0D9C0] shadow-[0_12px_24px_-8px_rgba(180,105,55,0.14),inset_0_2px_0_rgba(255,255,255,0.95)]",
    aquarela: "rounded-2xl bg-white/90 backdrop-blur-sm border border-[#D4ECE8] shadow-xs",
    caderno_esboco:
      "rounded-xl bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#1E293B]",
    isometrico:
      "rounded-2xl bg-white border border-[#CBE2E2] shadow-[0_12px_24px_-12px_rgba(15,118,110,0.16)]",
    revista_cientifica: "rounded-xl bg-[#FAF8F3] border border-[#DFD7C8]",
  };

  const heroArtworkSrc = INFOGRAPHIC_STYLE_ART[styleId];
  const posterIsDark = false;

  return (
    <div
      data-testid="visual-infographic-poster"
      data-style={styleId}
      className={`relative rounded-2xl border overflow-hidden transition-all duration-300 ${
        styleId === "isometrico"
          ? "bg-gradient-to-br from-[#F4F9F9] via-[#FFFFFF] to-[#EEF7F6] text-[#0F172A] border-[#CBE2E2]"
          : containerStyleMap[styleId]
      }`}
    >
      {/* Official Instituto Felicidade para Todos Solar Prism Top Band */}
      <div
        className="h-2.5 bg-gradient-to-r from-[#00C2CB] via-[#4EAD2B] via-50% via-[#FFBD0C] to-[#D71765]"
        aria-hidden="true"
      />

      <div className="p-5 sm:p-8 space-y-6">
        {/* Institutional Brand Bar (5-Petal Solar Crest + Official Signature) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DEC9] pb-4">
          <div className="flex items-center gap-3">
            <svg
              viewBox="0 0 48 30"
              className="w-9 h-6 shrink-0"
              aria-hidden="true"
            >
              <rect x="6" y="10" width="4.5" height="14" rx="2.2" fill="#00C2CB" transform="rotate(-24 8 22)" />
              <rect x="14" y="6" width="4.5" height="17" rx="2.2" fill="#4EAD2B" transform="rotate(-12 16 22)" />
              <rect x="21.75" y="3" width="4.5" height="20" rx="2.2" fill="#FFBD0C" />
              <rect x="29.5" y="6" width="4.5" height="17" rx="2.2" fill="#FEA917" transform="rotate(12 31 22)" />
              <rect x="37.5" y="10" width="4.5" height="14" rx="2.2" fill="#D71765" transform="rotate(24 39 22)" />
            </svg>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F766E]">
                Instituto Felicidade para Todos · Ecossistema Minha Felicidade
              </p>
              <p className="text-[10px] font-medium text-slate-500">
                Material Pedagógico Ilustrado · Base Científica Verificada (PAA v4.0)
              </p>
            </div>
          </div>
          {data.heroStat && (
            <div className="text-right">
              <span className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F766E] tabular-nums leading-none block">
                {data.heroStat}
              </span>
              <span className="text-[10px] font-semibold text-slate-600 block mt-0.5">
                {data.heroStatLabel || "Dado central do estudo"}
              </span>
            </div>
          )}
        </div>

        {/* Editorial Hero: Title + Bespoke Style Artwork Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center border-b border-[#E5DEC9]/80 pb-5">
          <div className="lg:col-span-7 space-y-2">
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-[#0F172A]">
              {data.title}
            </h3>
            <p className="text-sm font-semibold text-[#D96B16]">
              {data.subtitle}
            </p>
            <p className="text-xs sm:text-sm leading-relaxed pt-1 text-slate-700">
              {data.executiveLead}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#DFD7C8] bg-white shadow-sm aspect-[16/10]">
              <img
                src={heroArtworkSrc}
                alt={`Ilustração editorial no estilo ${styleId} para ${data.title}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Visual Section Blocks */}
        <div className={`grid ${gridCols} gap-4`}>
          {data.sections.map((sec, idx) => {
            const accentHex = PILLAR_COLORS[idx % PILLAR_COLORS.length];
            return (
              <div key={idx} className={`p-4 sm:p-5 space-y-3 ${cardStyleMap[styleId]}`}>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: posterIsDark ? "#2DD4BF" : accentHex }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: posterIsDark ? "#2DD4BF" : accentHex }}
                      aria-hidden="true"
                    />
                    {sec.tag}
                  </span>
                  {sec.highlightStat && (
                    <span className="text-[11px] font-bold tabular-nums px-2 py-0.5 rounded-md bg-[#FEF3C7] text-[#B45309]">
                      {sec.highlightStat}
                    </span>
                  )}
                </div>

                <h4 className="font-editorial text-base sm:text-lg font-bold leading-snug text-[#0F172A]">
                  {sec.heading}
                </h4>

                <p className="text-xs leading-relaxed text-slate-600">
                  {sec.summary}
                </p>

                <ul className="space-y-1.5 pt-1 text-xs">
                  {sec.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 leading-snug">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: accentHex }}
                        aria-hidden="true"
                      />
                      <span className="text-slate-800">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* 60-Second Classroom Micro-Practice Banner */}
        <div
          className={`p-4 sm:p-5 space-y-1.5 ${
            styleId === "argila_3d"
              ? "rounded-[1.5rem] bg-[#E3F5F1] border border-[#A5DDD2]"
              : styleId === "caderno_esboco"
                ? "rounded-xl bg-[#FEF9C3] border-2 border-[#1E293B]"
                : "rounded-2xl bg-[#E6F4F1] border border-[#0F766E]/25"
          }`}
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-1.5 text-[#0F766E]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Prática Rápida de 60 Segundos para a Sala de Aula
          </p>
          <p className="text-xs sm:text-sm font-medium leading-relaxed text-[#0F172A]">
            {data.microPractice60s}
          </p>
        </div>

        {/* Citations + Institutional Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E5DEC9]/80 text-[11px] text-slate-500">
          {data.citations.length > 0 && (
            <p className="leading-relaxed">
              <strong>Fontes científicas:</strong> {data.citations.join(" · ")}
            </p>
          )}
          <span className="font-semibold text-[#0F766E]">
            Instituto Felicidade para Todos · Minha Felicidade
          </span>
        </div>
      </div>
    </div>
  );
}

export function VisualInfographicRenderer({
  data,
  styleId,
  orientation,
  onChangeStyle,
  onChangeOrientation,
  compactToolbar = false,
}: VisualInfographicRendererProps) {
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [downloadedPng, setDownloadedPng] = useState(false);

  const handleDownloadPng = () => {
    exportInfographicPosterPng(data, styleId, orientation);
    setDownloadedPng(true);
    window.setTimeout(() => setDownloadedPng(false), 2400);
  };

  const handleCopyPlain = async () => {
    const plain = [
      `# ${data.title}`,
      data.subtitle,
      "",
      data.executiveLead,
      "",
      ...data.sections.map(
        (sec) =>
          `## [${sec.tag}] ${sec.heading}\n${sec.summary}\n${sec.items.map((it) => `- ${it}`).join("\n")}`,
      ),
      "",
      `Prática de 60s: ${data.microPractice60s}`,
      `Fontes: ${data.citations.join("; ")}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(plain);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 2000);
    } catch {
      // Ignore clipboard restriction
    }
  };

  return (
    <div className="space-y-4">
      {/* Live Style + Orientation + PNG Export Toolbar */}
      <div className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0F172A] dark:text-white">
            <Palette className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>Estilo Visual do Infográfico</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onChangeOrientation && !compactToolbar && (
              <div className="inline-flex rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#DFD7C8] dark:border-slate-700 p-0.5 gap-0.5">
                {INFOGRAPHIC_ORIENTATIONS.map((ori) => (
                  <button
                    key={ori.id}
                    type="button"
                    onClick={() => onChangeOrientation(ori.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                      orientation === ori.id
                        ? "bg-[#0F172A] text-white dark:bg-[#0F766E]"
                        : "text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white"
                    }`}
                  >
                    {ori.label.split(" ")[0]}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setFullscreenOpen(true)}
              className="min-h-[34px] px-3 rounded-lg bg-[#FAF8F3] dark:bg-slate-800 hover:border-[#0F766E] border border-[#DFD7C8] dark:border-slate-700 text-[#0F172A] dark:text-slate-100 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
              <span>Ampliar</span>
            </button>

            <button
              type="button"
              onClick={handleCopyPlain}
              className="min-h-[34px] px-3 rounded-lg bg-[#FAF8F3] dark:bg-slate-800 hover:border-[#0F766E] border border-[#DFD7C8] dark:border-slate-700 text-[#0F172A] dark:text-slate-100 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copiedText ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Texto</span>
                </>
              )}
            </button>

            <button
              type="button"
              data-testid="download-infographic-png-btn"
              onClick={handleDownloadPng}
              className="min-h-[34px] px-3.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              {downloadedPng ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-200" />
                  <span>PNG Baixado</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Baixar Imagem PNG</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 6 Live Style Switcher Cards with Real Editorial Micro-Illustrations */}
        {onChangeStyle && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {INFOGRAPHIC_STYLES.map((st) => {
              const active = st.id === styleId;
              return (
                <button
                  key={st.id}
                  type="button"
                  data-testid={`infographic-style-${st.id}`}
                  onClick={() => onChangeStyle(st.id)}
                  className={`group overflow-hidden rounded-xl border text-left transition-all cursor-pointer flex flex-col ${
                    active
                      ? "bg-[#0F766E] text-white border-[#0F766E] shadow-sm ring-2 ring-[#0F766E]/25"
                      : "bg-[#FAF8F3] dark:bg-[#0B1220] text-[#0F172A] dark:text-slate-200 border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E]"
                  }`}
                >
                  <div className="w-full aspect-[16/10] overflow-hidden bg-white">
                    <img
                      src={INFOGRAPHIC_STYLE_ART[st.id]}
                      alt={`Prévia visual do estilo ${st.label}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="p-2 min-w-0">
                    <span className="block text-[11px] font-bold leading-tight truncate">
                      {st.label.split(" ")[0]}
                    </span>
                    <span
                      className={`block text-[10px] truncate ${
                        active ? "text-teal-100" : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {st.shortTag}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Rendered Infographic Poster */}
      <InfographicPosterSurface data={data} styleId={styleId} orientation={orientation} />

      {/* Fullscreen Lightbox */}
      {fullscreenOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-4 sm:p-8 overflow-y-auto flex flex-col items-center gap-4"
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada do infográfico"
        >
          <div className="w-full max-w-5xl flex items-center justify-between text-white">
            <span className="text-xs font-semibold text-amber-200">
              {data.title} · Alta Resolução
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="min-h-[36px] px-3.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Baixar PNG</span>
              </button>
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                className="min-h-[36px] px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>Fechar</span>
              </button>
            </div>
          </div>

          <div className="w-full max-w-5xl">
            <InfographicPosterSurface data={data} styleId={styleId} orientation={orientation} />
          </div>
        </div>
      )}
    </div>
  );
}
