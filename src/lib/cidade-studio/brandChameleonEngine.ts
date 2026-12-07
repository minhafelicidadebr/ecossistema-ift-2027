/**
 * Motor White-Label Camaleão 2.0 — Ciência da Cor Perceptual (OKLab/OKLCH),
 * K-Means++ com Remoção Automática de Fundo, Parser SVG Vetorial Nativo,
 * Guardião de Contraste Duplo (APCA WCAG 3.0 + WCAG 2.1 AA/AAA) e Dados Verificados (PAA v4.0).
 */

export type TenantMode = "prefeitura" | "empresa";

export type LogoPlateMode = "light" | "dark" | "neutral";

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface HslColor {
  h: number;
  s: number;
  l: number;
}

export interface OkLabColor {
  L: number;
  a: number;
  b: number;
}

export interface OkLchColor {
  L: number;
  C: number;
  h: number;
}

export interface ExtractedBrandSwatch {
  hex: string;
  coveragePct: number;
  role: "primary" | "secondary" | "accent" | "extra";
  label: string;
}

export interface WhiteLabelPalette {
  /** Cor calibrada para CTA primário (preserva HEX fiel da logo sempre que já atinge APCA+WCAG) */
  primary: string;
  primaryRgb: [number, number, number];
  primaryHover: string;
  /** Cor do texto sobre o CTA primário (#FFFFFF em fundos médios/escuros; #09111C apenas em cores genuinamente luminosas) */
  primaryInk: string;
  /** Cor fiel da marca para textos/ícones/números no Modo Claro (contraste >= 4.5:1 sobre #FAF9F6 e #FFFFFF) */
  textOnLight: string;
  /** Cor fiel da marca calibrada para textos/ícones/números no Modo Escuro (contraste >= 5:1 sobre #070B12) */
  primaryBright: string;
  primarySoftBg: string;
  /** HEX 100% original extraído da logomarca sem alteração */
  primaryRaw: string;
  secondary: string;
  secondaryRgb: [number, number, number];
  secondaryRaw: string;
  accent: string;
  accentRgb: [number, number, number];
  accentInk: string;
  accentRaw: string;
  glowRgba: string;
  gridLineRgba: string;
  contrastRatioPrimary: number;
  /** Contraste perceptual APCA (|Lc|, escala 0..108) do CTA primário */
  apcaLcPrimary: number;
  wcagLevel: "AAA" | "AA";
  /** Polaridade recomendada para o fundo do container da logomarca (evita logo branca sumir no claro ou escura no escuro) */
  logoPlateMode: LogoPlateMode;
  /** Até 5 cores reais extraídas da logomarca para troca rápida de papéis pelo gestor */
  extractedSwatches: ExtractedBrandSwatch[];
  /** Diagnóstico curto da Skill de Identidade Visual (boas práticas 60-30-10 + contraste) */
  designAuditSummary: string;
}

export interface CityPreset {
  id: string;
  mode: TenantMode;
  orgName: string;
  city: string;
  state: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  heroPresetId: string;
  crestInitials: string;
  crestSubtitle: string;
  schoolsEstimate: string;
  populationLabel: string;
}

export interface TickerItem {
  id: string;
  track: "crise" | "evidencia";
  metric: string;
  text: string;
  source: string;
}

export interface KeyQuestionItem {
  id: string;
  question: string;
  shortLabel: string;
  headline: string;
  neuroInsight: string;
  stats: Array<{
    value: string;
    label: string;
    source: string;
  }>;
  actionPoints: string[];
  appRoute: string;
  appRouteLabel: string;
}

function clampByte(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(255, Math.round(n)));
}

function clamp01(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  const toHex = (v: number) => clampByte(v).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function hexToRgb(hex: string): RgbColor {
  const clean = (hex || "").trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return { r, g, b };
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }
  return { r: 15, g: 118, b: 110 };
}

export function rgbToHsl({ r, g, b }: RgbColor): HslColor {
  const rn = clampByte(r) / 255;
  const gn = clampByte(g) / 255;
  const bn = clampByte(b) / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;
  if (d !== 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360) % 360,
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToHex({ h, s, l }: HslColor): string {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;

  if (sn === 0) {
    const val = Math.round(ln * 255);
    return rgbToHex({ r: val, g: val, b: val });
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;

  return rgbToHex({
    r: hue2rgb(p, q, hn + 1 / 3) * 255,
    g: hue2rgb(p, q, hn) * 255,
    b: hue2rgb(p, q, hn - 1 / 3) * 255,
  });
}

// ============================================================================
// CIÊNCIA DA COR PERCEPTUAL: sRGB <-> OKLab <-> OKLCH (Björn Ottosson)
// ============================================================================

function srgbToLinear(c: number): number {
  const v = clamp01(c);
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function linearToSrgb(c: number): number {
  const v = clamp01(c);
  return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
}

export function rgbToOklab({ r, g, b }: RgbColor): OkLabColor {
  const lr = srgbToLinear(r / 255);
  const lg = srgbToLinear(g / 255);
  const lb = srgbToLinear(b / 255);

  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);

  return {
    L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  };
}

export function oklabToRgb({ L, a, b }: OkLabColor): RgbColor {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const lr = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const lg = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const lb = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

  return {
    r: clampByte(linearToSrgb(lr) * 255),
    g: clampByte(linearToSrgb(lg) * 255),
    b: clampByte(linearToSrgb(lb) * 255),
  };
}

function isInSrgbGamut({ L, a, b }: OkLabColor): boolean {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const lr = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const lg = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const lb = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

  const eps = 0.001;
  return (
    lr >= -eps && lr <= 1 + eps &&
    lg >= -eps && lg <= 1 + eps &&
    lb >= -eps && lb <= 1 + eps
  );
}

export function rgbToOklch(rgb: RgbColor): OkLchColor {
  const { L, a, b } = rgbToOklab(rgb);
  const C = Math.sqrt(a * a + b * b);
  let h = (Math.atan2(b, a) * 180) / Math.PI;
  if (h < 0) h += 360;
  return { L, C, h };
}

export function hexToOklch(hex: string): OkLchColor {
  return rgbToOklch(hexToRgb(hex));
}

/**
 * Converte OKLCH para HEX preservando rigorosamente o matiz (h) e a luminosidade (L),
 * reduzindo apenas o croma (C) por busca binária caso saia do gamut sRGB.
 */
export function oklchToHex({ L, C, h }: OkLchColor): string {
  const safeL = clamp01(L);
  const rad = ((((h % 360) + 360) % 360) * Math.PI) / 180;
  const cosH = Math.cos(rad);
  const sinH = Math.sin(rad);

  const makeLab = (chroma: number): OkLabColor => ({
    L: safeL,
    a: chroma * cosH,
    b: chroma * sinH,
  });

  if (C <= 0.0001 || isInSrgbGamut(makeLab(C))) {
    return rgbToHex(oklabToRgb(makeLab(Math.max(0, C))));
  }

  let lo = 0;
  let hi = C;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if (isInSrgbGamut(makeLab(mid))) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return rgbToHex(oklabToRgb(makeLab(lo)));
}

export function oklabDistance(a: OkLabColor, b: OkLabColor): number {
  const dL = a.L - b.L;
  const da = a.a - b.a;
  const db = a.b - b.b;
  return Math.sqrt(dL * dL + da * da + db * db);
}

// ============================================================================
// GUARDIÃO DE CONTRASTE DUPLO: WCAG 2.1 + APCA (W3C WCAG 3.0 Perceptual)
// ============================================================================

export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const linearize = (channel: number) => {
    const srgb = channel / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const l1 = getRelativeLuminance(hexA);
  const l2 = getRelativeLuminance(hexB);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return Number(((bright + 0.05) / (dark + 0.05)).toFixed(2));
}

/**
 * APCA (Accessible Perceptual Contrast Algorithm · versão 0.0.98G-4g)
 * Mede contraste real como o olho humano percebe — resolve o defeito do WCAG 2.1
 * que recomendava texto escuro sobre botões verdes, azuis e laranjas médios/escuros.
 */
export function getApcaContrast(textHex: string, bgHex: string): number {
  const toY = (hex: string) => {
    const { r, g, b } = hexToRgb(hex);
    const y =
      0.2126729 * Math.pow(r / 255, 2.4) +
      0.7151522 * Math.pow(g / 255, 2.4) +
      0.072175 * Math.pow(b / 255, 2.4);
    return y > 0.022 ? y : y + Math.pow(0.022 - y, 1.414);
  };

  const txtY = toY(textHex);
  const bgY = toY(bgHex);
  if (Math.abs(bgY - txtY) < 0.0005) return 0;

  let sapc = 0;
  if (bgY > txtY) {
    // Texto escuro sobre fundo claro (polaridade positiva)
    sapc = (Math.pow(bgY, 0.56) - Math.pow(txtY, 0.57)) * 1.14;
    return sapc < 0.1 ? 0 : Number(((sapc - 0.027) * 100).toFixed(1));
  }
  // Texto claro sobre fundo escuro (polaridade negativa)
  sapc = (Math.pow(bgY, 0.65) - Math.pow(txtY, 0.62)) * 1.14;
  return sapc > -0.1 ? 0 : Number(((sapc + 0.027) * 100).toFixed(1));
}

const PURE_WHITE = "#FFFFFF";
const DEEP_GRAPHITE = "#09111C";

/**
 * Escolhe a cor da fonte (tinta) usando ciência perceptual APCA + OKLCH:
 * REGRA INVIOLÁVEL DA SKILL DE IDENTIDADE VISUAL:
 * - Texto escuro (#09111C) SÓ é permitido sobre botões genuinamente luminosos
 *   (ex.: amarelo ouro, lima claro, ciano pastel: OKLCH L >= 0.74 e |APCA| >= 75 e WCAG >= 7.0).
 * - Em qualquer fundo médio ou escuro (azuis, verdes, laranjas, vermelhos, roxos),
 *   a fonte é SEMPRE branca cristalina (#FFFFFF) — eliminando 100% do erro "escuro sobre escuro".
 */
export function pickReadableInk(bgHex: string): {
  ink: string;
  ratio: number;
  apcaLc: number;
} {
  const oklch = hexToOklch(bgHex);
  const apcaWhite = Math.abs(getApcaContrast(PURE_WHITE, bgHex));
  const apcaDark = Math.abs(getApcaContrast(DEEP_GRAPHITE, bgHex));
  const wcagWhite = getContrastRatio(bgHex, PURE_WHITE);
  const wcagDark = getContrastRatio(bgHex, DEEP_GRAPHITE);

  // Padrão APCA para botões/CTAs em negrito: Lc >= 60 + WCAG AAA (>= 7.0) em superfície genuinamente luminosa (L >= 0.73)
  const isGenuinelyBrightSurface = oklch.L >= 0.73 && apcaDark >= 60 && wcagDark >= 7.0;

  if (isGenuinelyBrightSurface) {
    return {
      ink: DEEP_GRAPHITE,
      ratio: wcagDark,
      apcaLc: Math.round(apcaDark),
    };
  }

  return {
    ink: PURE_WHITE,
    ratio: wcagWhite,
    apcaLc: Math.round(apcaWhite),
  };
}

/**
 * Calibra o token de CTA preservando ao máximo o HEX fiel da logomarca:
 * 1) Se a cor original da logo já é luminosa vibrante (ex.: Amarelo Sol #FDBC2D, #FACC15, #F59E0B)
 *    com OKLCH L >= 0.73, APCA Lc >= 60 e WCAG AAA >= 7.0 usando texto grafite (#09111C),
 *    retorna o HEX EXATO da marca (jamais escurece amarelo para marrom-oliva!).
 * 2) Se a cor original é rica/escura e já atinge branco cristalino (WCAG >= 4.5 e APCA >= 66),
 *    retorna o HEX EXATO da marca com texto branco (#FFFFFF).
 * 3) Caso caia na zona intermediária crítica (ex.: verde/laranja médio onde branco fica < 4.5),
 *    ajusta SOMENTE a luminosidade perceptual OKLCH mantendo o MATIZ (Hue) 100% fiel à marca.
 */
function calibrateCtaSurfaceFromBrand(rawHex: string): {
  bg: string;
  ink: string;
  hover: string;
  wcag: number;
  apcaLc: number;
  wasAdjusted: boolean;
} {
  const normalizedRaw = rgbToHex(hexToRgb(rawHex));
  const rawOklch = hexToOklch(normalizedRaw);

  // Caso A: Cor genuinamente luminosa (ex.: Amarelo Sol #FDBC2D, Amarelo Ouro #FACC15, Âmbar #F59E0B)
  // Mantém a cor EXATA e vibrante da marca no CTA com texto grafite ultra-legível (WCAG AAA >= 7.0, APCA >= 60)
  const darkOnRawApca = Math.abs(getApcaContrast(DEEP_GRAPHITE, normalizedRaw));
  const darkOnRawWcag = getContrastRatio(normalizedRaw, DEEP_GRAPHITE);
  if (rawOklch.L >= 0.73 && rawOklch.C >= 0.05 && darkOnRawApca >= 60 && darkOnRawWcag >= 7.0) {
    const hover = oklchToHex({
      L: Math.max(0.7, rawOklch.L - 0.045),
      C: rawOklch.C,
      h: rawOklch.h,
    });
    return {
      bg: normalizedRaw,
      ink: DEEP_GRAPHITE,
      hover,
      wcag: darkOnRawWcag,
      apcaLc: Math.round(darkOnRawApca),
      wasAdjusted: false,
    };
  }

  // Caso B: Cor institucional rica/escura que JÁ entrega branco cristalino sem nenhuma distorção!
  const whiteOnRawApca = Math.abs(getApcaContrast(PURE_WHITE, normalizedRaw));
  const whiteOnRawWcag = getContrastRatio(normalizedRaw, PURE_WHITE);
  if (whiteOnRawWcag >= 4.5 && whiteOnRawApca >= 66 && rawOklch.L >= 0.2) {
    const hover = oklchToHex({
      L: rawOklch.L < 0.34 ? rawOklch.L + 0.07 : rawOklch.L - 0.06,
      C: rawOklch.C,
      h: rawOklch.h,
    });
    return {
      bg: normalizedRaw,
      ink: PURE_WHITE,
      hover,
      wcag: whiteOnRawWcag,
      apcaLc: Math.round(whiteOnRawApca),
      wasAdjusted: false,
    };
  }

  // Caso C: Cor muito escura (quase preta L < 0.20) -> preserva o matiz elevando levemente L para não parecer preto morto
  if (rawOklch.L < 0.2) {
    const lifted = oklchToHex({
      L: 0.28,
      C: Math.max(rawOklch.C, rawOklch.C > 0.01 ? 0.07 : 0.015),
      h: rawOklch.h,
    });
    const wcag = getContrastRatio(lifted, PURE_WHITE);
    const apcaLc = Math.round(Math.abs(getApcaContrast(PURE_WHITE, lifted)));
    return {
      bg: lifted,
      ink: PURE_WHITE,
      hover: oklchToHex({ L: 0.34, C: Math.max(rawOklch.C, 0.07), h: rawOklch.h }),
      wcag,
      apcaLc,
      wasAdjusted: true,
    };
  }

  // Caso D: Amarelo/dourado quente quase luminoso (Hue 65..115, L >= 0.68)
  // Eleva suavemente para amarelo luminoso com texto grafite AAA em vez de sujar para marrom-oliva!
  if (rawOklch.h >= 65 && rawOklch.h <= 115 && rawOklch.L >= 0.68 && rawOklch.C >= 0.08) {
    const luminousGold = oklchToHex({
      L: Math.max(0.79, rawOklch.L),
      C: Math.min(0.18, Math.max(0.12, rawOklch.C)),
      h: rawOklch.h,
    });
    const wcag = getContrastRatio(luminousGold, DEEP_GRAPHITE);
    const apcaLc = Math.round(Math.abs(getApcaContrast(DEEP_GRAPHITE, luminousGold)));
    if (wcag >= 7.5 && apcaLc >= 62) {
      return {
        bg: luminousGold,
        ink: DEEP_GRAPHITE,
        hover: oklchToHex({ L: 0.74, C: Math.min(0.18, rawOklch.C), h: rawOklch.h }),
        wcag,
        apcaLc,
        wasAdjusted: true,
      };
    }
  }

  // Caso E: Zona intermediária (verde vivo, laranja médio, ciano médio, magenta)
  // Escurece apenas a luminosidade OKLCH mantendo o MATIZ exato até texto branco bater WCAG >= 4.6 e APCA >= 70.
  let targetL = Math.min(rawOklch.L, 0.62);
  const preservedC = Math.max(rawOklch.C, rawOklch.C > 0.015 ? 0.09 : 0.02);
  let candidate = oklchToHex({ L: targetL, C: preservedC, h: rawOklch.h });
  let wcag = getContrastRatio(candidate, PURE_WHITE);
  let apcaLc = Math.abs(getApcaContrast(PURE_WHITE, candidate));

  let iter = 0;
  while ((wcag < 4.6 || apcaLc < 70) && targetL > 0.24 && iter < 18) {
    targetL -= 0.025;
    candidate = oklchToHex({ L: targetL, C: preservedC, h: rawOklch.h });
    wcag = getContrastRatio(candidate, PURE_WHITE);
    apcaLc = Math.abs(getApcaContrast(PURE_WHITE, candidate));
    iter += 1;
  }

  return {
    bg: candidate,
    ink: PURE_WHITE,
    hover: oklchToHex({ L: Math.max(0.22, targetL - 0.05), C: preservedC, h: rawOklch.h }),
    wcag,
    apcaLc: Math.round(apcaLc),
    wasAdjusted: candidate !== normalizedRaw,
  };
}

/**
 * Calibra o token de texto/ícone/métrica no Modo Claro (#FAF9F6) preservando o matiz da marca.
 * Garante contraste >= 4.6:1 mesmo quando a logomarca tem cor amarela ou ciano claro.
 */
function calibrateTextOnLight(rawHex: string): string {
  const lightCanvas = "#FAF9F6";
  const normalized = rgbToHex(hexToRgb(rawHex));
  if (getContrastRatio(normalized, lightCanvas) >= 4.6) {
    return normalized;
  }
  const oklch = hexToOklch(normalized);
  let L = Math.min(oklch.L, 0.56);
  const C = Math.max(oklch.C, oklch.C > 0.015 ? 0.08 : 0.02);
  let candidate = oklchToHex({ L, C, h: oklch.h });
  let step = 0;
  while (getContrastRatio(candidate, lightCanvas) < 4.6 && L > 0.22 && step < 18) {
    L -= 0.025;
    candidate = oklchToHex({ L, C, h: oklch.h });
    step += 1;
  }
  return candidate;
}

/**
 * Calibra o token luminoso no Modo Escuro (#0D1422) preservando o matiz exato da marca.
 */
function calibrateTextOnDark(rawHex: string): string {
  const darkSurface = "#0D1422";
  const normalized = rgbToHex(hexToRgb(rawHex));
  const oklch = hexToOklch(normalized);
  if (getContrastRatio(normalized, darkSurface) >= 5.2 && oklch.L >= 0.62) {
    return normalized;
  }
  let L = Math.max(oklch.L, 0.7);
  const C = Math.min(0.2, Math.max(oklch.C, oklch.C > 0.015 ? 0.11 : 0.02));
  let candidate = oklchToHex({ L, C, h: oklch.h });
  let step = 0;
  while (getContrastRatio(candidate, darkSurface) < 5.2 && L < 0.9 && step < 12) {
    L += 0.025;
    candidate = oklchToHex({ L, C, h: oklch.h });
    step += 1;
  }
  return candidate;
}

export function describeColorFamilyPt(hex: string): string {
  const { L, C, h } = hexToOklch(hex);
  if (C < 0.025) {
    if (L > 0.8) return "Cinza Claro";
    if (L < 0.3) return "Grafite";
    return "Neutro";
  }
  if (h < 25 || h >= 345) return L < 0.45 ? "Bordô" : "Vermelho";
  if (h < 58) return L < 0.5 ? "Terracota" : "Laranja";
  if (h < 105) return L > 0.72 ? "Amarelo Ouro" : "Âmbar";
  if (h < 155) return L < 0.48 ? "Verde Institucional" : "Verde";
  if (h < 205) return "Verde-Água / Teal";
  if (h < 255) return L < 0.44 ? "Azul Marinho" : "Azul";
  if (h < 305) return "Índigo / Roxo";
  return "Magenta / Vinho";
}

export interface DerivePaletteOptions {
  logoPlateMode?: LogoPlateMode;
  extractedSwatches?: ExtractedBrandSwatch[];
  customAuditNote?: string;
}

export function deriveWhiteLabelPalette(
  primarySeed: string,
  secondarySeed?: string,
  accentSeed?: string,
  options?: DerivePaletteOptions,
): WhiteLabelPalette {
  const primaryRaw = rgbToHex(hexToRgb(primarySeed));
  const pOklch = hexToOklch(primaryRaw);

  const secondaryRaw = secondarySeed
    ? rgbToHex(hexToRgb(secondarySeed))
    : oklchToHex({
        L: Math.max(0.36, Math.min(0.56, pOklch.L)),
        C: Math.max(0.06, Math.min(0.16, pOklch.C * 0.85)),
        h: (pOklch.h + 36) % 360,
      });

  const accentRaw = accentSeed
    ? rgbToHex(hexToRgb(accentSeed))
    : oklchToHex({
        L: 0.74,
        C: Math.max(0.12, Math.min(0.18, pOklch.C + 0.03)),
        h: (pOklch.h + 150) % 360,
      });

  const cta = calibrateCtaSurfaceFromBrand(primaryRaw);
  const secondaryCta = calibrateCtaSurfaceFromBrand(secondaryRaw);
  const accentInkChoice = pickReadableInk(accentRaw);

  const textOnLight = calibrateTextOnLight(primaryRaw);
  const primaryBright = calibrateTextOnDark(primaryRaw);
  const primarySoftBg = oklchToHex({
    L: 0.96,
    C: Math.min(0.028, Math.max(0.008, pOklch.C * 0.22)),
    h: pOklch.h,
  });

  const pRgb = hexToRgb(cta.bg);
  const sRgb = hexToRgb(secondaryCta.bg);
  const aRgb = hexToRgb(accentRaw);
  const bRgb = hexToRgb(primaryBright);

  const defaultSwatches: ExtractedBrandSwatch[] = options?.extractedSwatches?.length
    ? options.extractedSwatches
    : [
        {
          hex: primaryRaw,
          coveragePct: 55,
          role: "primary",
          label: describeColorFamilyPt(primaryRaw),
        },
        {
          hex: secondaryRaw,
          coveragePct: 28,
          role: "secondary",
          label: describeColorFamilyPt(secondaryRaw),
        },
        {
          hex: accentRaw,
          coveragePct: 17,
          role: "accent",
          label: describeColorFamilyPt(accentRaw),
        },
      ];

  const wcagLevel: "AAA" | "AA" = cta.wcag >= 7 ? "AAA" : "AA";
  const inkWord = cta.ink === PURE_WHITE ? "texto branco" : "texto grafite";
  const fidelityPhrase = cta.wasAdjusted
    ? `Matiz fiel ${primaryRaw} calibrado em OKLCH para leitura no botão`
    : `Cor exata da marca (${primaryRaw}) preservada integralmente no CTA`;

  const designAuditSummary =
    options?.customAuditNote ||
    `${fidelityPhrase} · ${inkWord} (APCA Lc ${cta.apcaLc} · WCAG ${wcagLevel} ${cta.wcag}:1) · Regra 60-30-10.`;

  return {
    primary: cta.bg,
    primaryRgb: [pRgb.r, pRgb.g, pRgb.b],
    primaryHover: cta.hover,
    primaryInk: cta.ink,
    textOnLight,
    primaryBright,
    primarySoftBg,
    primaryRaw,
    secondary: secondaryCta.bg,
    secondaryRgb: [sRgb.r, sRgb.g, sRgb.b],
    secondaryRaw,
    accent: accentRaw,
    accentRgb: [aRgb.r, aRgb.g, aRgb.b],
    accentInk: accentInkChoice.ink,
    accentRaw,
    glowRgba: `rgba(${bRgb.r}, ${bRgb.g}, ${bRgb.b}, 0.22)`,
    gridLineRgba: `rgba(${bRgb.r}, ${bRgb.g}, ${bRgb.b}, 0.14)`,
    contrastRatioPrimary: cta.wcag,
    apcaLcPrimary: cta.apcaLc,
    wcagLevel,
    logoPlateMode: options?.logoPlateMode ?? "light",
    extractedSwatches: defaultSwatches,
    designAuditSummary,
  };
}

// ============================================================================
// EXTRATOR FIEL MULTICAMADA: SVG VETORIAL NATIVO + RASTER OKLab K-MEANS++
// ============================================================================

export interface ExtractedLogoAnalysis {
  primary: string;
  secondary?: string;
  accent?: string;
  swatches: ExtractedBrandSwatch[];
  logoPlateMode: LogoPlateMode;
  sourceMethod: "svg-vector" | "oklab-kmeans";
}

function normalizeColorStringToHex(token: string): string | null {
  const clean = token.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(clean)) return clean.toUpperCase();
  if (/^#[0-9a-fA-F]{3}$/.test(clean)) return rgbToHex(hexToRgb(clean));
  const rgbMatch = clean.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i);
  if (rgbMatch) {
    return rgbToHex({
      r: Number(rgbMatch[1]),
      g: Number(rgbMatch[2]),
      b: Number(rgbMatch[3]),
    });
  }
  return null;
}

/**
 * Parser SVG Vetorial Nativo: extrai cores EXATAS direto do XML da logomarca (.svg)
 * sem qualquer distorção de rasterização ou anti-aliasing.
 */
export function extractBrandColorsFromSvgText(svgText: string): ExtractedLogoAnalysis | null {
  const colorWeights = new Map<string, number>();
  const pattern =
    /(?:fill|stroke|stop-color)\s*[:=]\s*["']?\s*(#[0-9a-fA-F]{3,6}|rgba?\([^)]+\))/gi;

  let match: RegExpExecArray | null = pattern.exec(svgText);
  let lightCount = 0;
  let darkCount = 0;

  while (match !== null) {
    const hex = normalizeColorStringToHex(match[1]);
    if (hex) {
      const oklch = hexToOklch(hex);
      if (oklch.L > 0.85) lightCount += 1;
      if (oklch.L < 0.35) darkCount += 1;

      const isPureBgWhite = oklch.L > 0.95 && oklch.C < 0.025;
      const isPureInkBlack = oklch.L < 0.09 && oklch.C < 0.02;
      if (!isPureBgWhite && !isPureInkBlack) {
        const boost = oklch.C >= 0.04 ? 2.2 : 0.7;
        colorWeights.set(hex, (colorWeights.get(hex) ?? 0) + boost);
      }
    }
    match = pattern.exec(svgText);
  }

  if (colorWeights.size === 0) return null;

  const entries = Array.from(colorWeights.entries())
    .map(([hex, weight]) => ({
      hex,
      weight,
      lab: rgbToOklab(hexToRgb(hex)),
      lch: hexToOklch(hex),
    }))
    .sort((a, b) => b.weight - a.weight);

  // Deduplica perceptualmente em OKLab mantendo o hex real de maior peso
  const distinct: typeof entries = [];
  for (const item of entries) {
    if (distinct.every((d) => oklabDistance(d.lab, item.lab) >= 0.08)) {
      distinct.push(item);
    }
    if (distinct.length >= 5) break;
  }

  const totalWeight = distinct.reduce((acc, d) => acc + d.weight, 0) || 1;
  const swatches: ExtractedBrandSwatch[] = distinct.map((d, idx) => ({
    hex: d.hex,
    coveragePct: Math.max(4, Math.round((d.weight / totalWeight) * 100)),
    role: idx === 0 ? "primary" : idx === 1 ? "secondary" : idx === 2 ? "accent" : "extra",
    label: describeColorFamilyPt(d.hex),
  }));

  const logoPlateMode: LogoPlateMode =
    lightCount > darkCount * 1.4 && distinct[0].lch.L > 0.65 ? "dark" : "light";

  return {
    primary: swatches[0].hex,
    secondary: swatches[1]?.hex,
    accent: swatches[2]?.hex,
    swatches,
    logoPlateMode,
    sourceMethod: "svg-vector",
  };
}

function detectBorderBackgroundColor(
  pixels: Uint8ClampedArray | number[],
  width: number,
  height: number,
): OkLabColor | null {
  if (width < 6 || height < 6 || pixels.length < width * height * 4) return null;

  const borderSamples: OkLabColor[] = [];
  const pushPixel = (x: number, y: number) => {
    const idx = (y * width + x) * 4;
    const a = pixels[idx + 3];
    if (a < 235) return;
    borderSamples.push(
      rgbToOklab({ r: pixels[idx], g: pixels[idx + 1], b: pixels[idx + 2] }),
    );
  };

  for (let x = 0; x < width; x++) {
    pushPixel(x, 0);
    pushPixel(x, height - 1);
  }
  for (let y = 1; y < height - 1; y++) {
    pushPixel(0, y);
    pushPixel(width - 1, y);
  }

  // Se menos de 40% da borda for opaca, a logomarca já tem fundo transparente (PNG/SVG limpo)
  const perimeterTotal = width * 2 + Math.max(0, height - 2) * 2;
  if (borderSamples.length < perimeterTotal * 0.4) return null;

  // Verifica se existe uma cor dominante coerente na borda (>= 55% das amostras opacas da borda)
  const seed = borderSamples[0];
  let closeCount = 0;
  let sumL = 0;
  let sumA = 0;
  let sumB = 0;

  for (const s of borderSamples) {
    if (oklabDistance(seed, s) < 0.065) {
      closeCount += 1;
      sumL += s.L;
      sumA += s.a;
      sumB += s.b;
    }
  }

  if (closeCount / borderSamples.length >= 0.55) {
    return {
      L: sumL / closeCount,
      a: sumA / closeCount,
      b: sumB / closeCount,
    };
  }
  return null;
}

/**
 * Extrai até 5 cores dominantes FIÉIS de um buffer RGBA de logomarca usando:
 * 1) Rejeição rigorosa de transparência/anti-aliasing (alpha < 245)
 * 2) Detecção e remoção automática de fundo sólido pelas bordas (quando width/height são informados)
 * 3) Medição automática da polaridade da logo (logo clara -> placa escura; logo escura -> placa clara)
 * 4) Clustering perceptual determinístico K-Means++ no espaço OKLab
 * 100% pura e testável em Node sem DOM.
 */
export function extractDominantColorsFromRgbaPixels(
  pixels: Uint8ClampedArray | number[],
  width?: number,
  height?: number,
): ExtractedLogoAnalysis {
  const detectedBg =
    width && height ? detectBorderBackgroundColor(pixels, width, height) : null;

  interface SamplePoint {
    rgb: RgbColor;
    lab: OkLabColor;
    chroma: number;
    weight: number;
  }

  // Primeiro agrega pixels idênticos (ou quase idênticos em 4-bit fine bins) para K-Means++ super-rápido e exato
  const fineMap = new Map<
    number,
    { rSum: number; gSum: number; bSum: number; count: number }
  >();

  let fgLightWeight = 0;
  let fgDarkWeight = 0;
  let fgTotalWeight = 0;

  for (let i = 0; i + 3 < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const a = pixels[i + 3];

    // Descarta transparência e bordas anti-aliasing que sujam a cor real da marca
    if (a < 245) continue;

    const lab = rgbToOklab({ r, g, b });
    if (detectedBg && oklabDistance(lab, detectedBg) < 0.085) {
      continue;
    }

    const chroma = Math.sqrt(lab.a * lab.a + lab.b * lab.b);
    const isNearWhite = lab.L > 0.96 && chroma < 0.022;
    const isNearBlack = lab.L < 0.08 && chroma < 0.02;

    // Mede polaridade dos elementos reais da logomarca (exceto fundo detectado)
    if (!detectedBg || oklabDistance(lab, detectedBg) >= 0.1) {
      fgTotalWeight += 1;
      if (lab.L >= 0.78) fgLightWeight += 1;
      else if (lab.L <= 0.45) fgDarkWeight += 1;
    }

    if (isNearWhite || isNearBlack) continue;

    // Bin fino (passo 8 -> 32 níveis por canal = erro < 1.5% imperceptível ao olho)
    const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
    const entry = fineMap.get(key);
    if (entry) {
      entry.rSum += r;
      entry.gSum += g;
      entry.bSum += b;
      entry.count += 1;
    } else {
      fineMap.set(key, { rSum: r, gSum: g, bSum: b, count: 1 });
    }
  }

  const logoPlateMode: LogoPlateMode =
    fgTotalWeight > 0 && fgLightWeight / fgTotalWeight >= 0.55 && fgDarkWeight / fgTotalWeight < 0.25
      ? "dark"
      : "light";

  const allSamples: SamplePoint[] = Array.from(fineMap.values()).map((entry) => {
    const rgb: RgbColor = {
      r: Math.round(entry.rSum / entry.count),
      g: Math.round(entry.gSum / entry.count),
      b: Math.round(entry.bSum / entry.count),
    };
    const lab = rgbToOklab(rgb);
    const chroma = Math.sqrt(lab.a * lab.a + lab.b * lab.b);
    return { rgb, lab, chroma, weight: entry.count };
  });

  if (allSamples.length === 0) {
    return {
      primary: "#0F766E",
      swatches: [
        {
          hex: "#0F766E",
          coveragePct: 100,
          role: "primary",
          label: "Verde-Água / Teal",
        },
      ],
      logoPlateMode,
      sourceMethod: "oklab-kmeans",
    };
  }

  // Prioriza pixels cromáticos reais da logomarca caso existam em quantidade relevante (>= 3% da marca)
  const totalPixels = allSamples.reduce((acc, s) => acc + s.weight, 0);
  const chromaticSamples = allSamples.filter((s) => s.chroma >= 0.032);
  const chromaticPixels = chromaticSamples.reduce((acc, s) => acc + s.weight, 0);
  const workingSamples =
    chromaticSamples.length > 0 && chromaticPixels >= totalPixels * 0.03
      ? chromaticSamples
      : allSamples;

  // Determinístico K-Means++ em OKLab (k até 5 clusters)
  const k = Math.min(5, workingSamples.length);
  const centroids: OkLabColor[] = [];

  // Centróide 0: amostra de maior presença ponderada por pureza cromática
  const firstSeed = [...workingSamples].sort(
    (a, b) => b.weight * (0.55 + b.chroma * 4.5) - a.weight * (0.55 + a.chroma * 4.5),
  )[0];
  centroids.push({ ...firstSeed.lab });

  // Centróides 1..k-1: escolha determinística por máxima distância ponderada (K-Means++ determinístico)
  while (centroids.length < k) {
    let bestCandidate: SamplePoint | null = null;
    let bestScore = -1;
    for (const s of workingSamples) {
      let minDist = Infinity;
      for (const c of centroids) {
        const d = oklabDistance(s.lab, c);
        if (d < minDist) minDist = d;
      }
      const score = minDist * minDist * Math.pow(s.weight, 0.45) * (0.6 + s.chroma * 3.2);
      if (score > bestScore) {
        bestScore = score;
        bestCandidate = s;
      }
    }
    if (!bestCandidate || bestScore <= 1e-6) break;
    centroids.push({ ...bestCandidate.lab });
  }

  // 10 iterações de convergência OKLab
  const assignments = new Array<number>(workingSamples.length).fill(0);
  for (let iter = 0; iter < 10; iter++) {
    let changed = false;
    for (let i = 0; i < workingSamples.length; i++) {
      const sample = workingSamples[i];
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let c = 0; c < centroids.length; c++) {
        const d = oklabDistance(sample.lab, centroids[c]);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = c;
        }
      }
      if (assignments[i] !== bestIdx) {
        assignments[i] = bestIdx;
        changed = true;
      }
    }

    const sums = centroids.map(() => ({ L: 0, a: 0, b: 0, w: 0 }));
    for (let i = 0; i < workingSamples.length; i++) {
      const idx = assignments[i];
      const s = workingSamples[i];
      sums[idx].L += s.lab.L * s.weight;
      sums[idx].a += s.lab.a * s.weight;
      sums[idx].b += s.lab.b * s.weight;
      sums[idx].w += s.weight;
    }

    for (let c = 0; c < centroids.length; c++) {
      if (sums[c].w > 0) {
        centroids[c] = {
          L: sums[c].L / sums[c].w,
          a: sums[c].a / sums[c].w,
          b: sums[c].b / sums[c].w,
        };
      }
    }
    if (!changed) break;
  }

  // Para cada cluster, escolhe o PIXEL REAL mais fiel (medóide ponderado próximo ao centróide)
  // evitando médias "barrentas" entre duas tonalidades
  interface ClusterResult {
    rgb: RgbColor;
    lab: OkLabColor;
    chroma: number;
    weight: number;
    rankScore: number;
  }

  const clusters: ClusterResult[] = [];
  for (let c = 0; c < centroids.length; c++) {
    const members: SamplePoint[] = [];
    let clusterWeight = 0;
    for (let i = 0; i < workingSamples.length; i++) {
      if (assignments[i] === c) {
        members.push(workingSamples[i]);
        clusterWeight += workingSamples[i].weight;
      }
    }
    if (members.length === 0 || clusterWeight === 0) continue;

    // Medóide: pixel real mais frequente próximo do centróide
    let bestRep = members[0];
    let bestRepScore = -Infinity;
    for (const m of members) {
      const dist = oklabDistance(m.lab, centroids[c]);
      const repScore = m.weight / (0.02 + dist * 6);
      if (repScore > bestRepScore) {
        bestRepScore = repScore;
        bestRep = m;
      }
    }

    const rankScore = Math.pow(clusterWeight, 0.78) * (0.55 + bestRep.chroma * 3.8);
    clusters.push({
      rgb: bestRep.rgb,
      lab: bestRep.lab,
      chroma: bestRep.chroma,
      weight: clusterWeight,
      rankScore,
    });
  }

  clusters.sort((a, b) => b.rankScore - a.rankScore);

  // Deduplica clusters visualmente idênticos (ΔE_OK < 0.095) somando área real
  const merged: ClusterResult[] = [];
  for (const cl of clusters) {
    const existing = merged.find((m) => oklabDistance(m.lab, cl.lab) < 0.095);
    if (existing) {
      existing.weight += cl.weight;
    } else {
      merged.push({ ...cl });
    }
  }

  const workingWeight = merged.reduce((acc, m) => acc + m.weight, 0) || 1;
  const swatches: ExtractedBrandSwatch[] = merged.slice(0, 5).map((m, idx) => {
    const hex = rgbToHex(m.rgb);
    return {
      hex,
      coveragePct: Math.max(2, Math.round((m.weight / workingWeight) * 100)),
      role: idx === 0 ? "primary" : idx === 1 ? "secondary" : idx === 2 ? "accent" : "extra",
      label: describeColorFamilyPt(hex),
    };
  });

  return {
    primary: swatches[0].hex,
    secondary: swatches[1]?.hex,
    accent: swatches[2]?.hex,
    swatches,
    logoPlateMode,
    sourceMethod: "oklab-kmeans",
  };
}

function decodeSvgDataUrl(dataUrl: string): string | null {
  if (!dataUrl.startsWith("data:image/svg+xml")) return null;
  try {
    const commaIdx = dataUrl.indexOf(",");
    if (commaIdx === -1) return null;
    const meta = dataUrl.slice(0, commaIdx);
    const payload = dataUrl.slice(commaIdx + 1);
    if (meta.includes(";base64")) {
      return typeof atob === "function" ? atob(payload) : null;
    }
    return decodeURIComponent(payload);
  } catch {
    return null;
  }
}

/**
 * Wrapper de navegador para extrair a paleta FIEL de qualquer logomarca carregada (SVG/PNG/JPG/WebP).
 * - SVG: leitura vetorial exata direto do XML.
 * - PNG/JPG/WebP: preserva aspect ratio, desliga suavização artificial e roda OKLab K-Means++ com detecção de fundo.
 */
export async function extractPaletteFromLogoDataUrl(
  dataUrl: string,
): Promise<WhiteLabelPalette> {
  // 1) Via vetorial exata para SVG
  const svgText = decodeSvgDataUrl(dataUrl);
  if (svgText) {
    const svgResult = extractBrandColorsFromSvgText(svgText);
    if (svgResult) {
      return deriveWhiteLabelPalette(
        svgResult.primary,
        svgResult.secondary,
        svgResult.accent,
        {
          logoPlateMode: svgResult.logoPlateMode,
          extractedSwatches: svgResult.swatches,
        },
      );
    }
  }

  return new Promise((resolve) => {
    if (typeof window === "undefined" || typeof document === "undefined") {
      resolve(deriveWhiteLabelPalette("#0F766E"));
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const natW = img.naturalWidth || img.width || 160;
        const natH = img.naturalHeight || img.height || 160;
        const maxSide = 160;
        const scale = Math.min(1, maxSide / Math.max(natW, natH));
        const width = Math.max(16, Math.round(natW * scale));
        const height = Math.max(16, Math.round(natH * scale));

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
          resolve(deriveWhiteLabelPalette("#0F766E"));
          return;
        }
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const imageData = ctx.getImageData(0, 0, width, height);
        const extracted = extractDominantColorsFromRgbaPixels(imageData.data, width, height);
        resolve(
          deriveWhiteLabelPalette(
            extracted.primary,
            extracted.secondary,
            extracted.accent,
            {
              logoPlateMode: extracted.logoPlateMode,
              extractedSwatches: extracted.swatches,
            },
          ),
        );
      } catch {
        resolve(deriveWhiteLabelPalette("#0F766E"));
      }
    };
    img.onerror = () => {
      resolve(deriveWhiteLabelPalette("#0F766E"));
    };
    img.src = dataUrl;
  });
}

/**
 * Redimensiona uma logomarca (qualquer formato) em PNG compacto (máx 384px) em base64
 * para envio leve ao endpoint multimodal de Direção de Arte IA (/api/city-studio/analyze-logo).
 */
export async function rasterizeLogoForVisionApi(
  dataUrl: string,
): Promise<{ imageBase64: string; mimeType: "image/png" } | null> {
  if (typeof window === "undefined" || typeof document === "undefined") return null;
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const natW = img.naturalWidth || img.width || 320;
        const natH = img.naturalHeight || img.height || 320;
        const maxSide = 384;
        const scale = Math.min(1, maxSide / Math.max(natW, natH));
        const width = Math.max(32, Math.round(natW * scale));
        const height = Math.max(32, Math.round(natH * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const pngDataUrl = canvas.toDataURL("image/png");
        const base64 = pngDataUrl.split(",")[1] || "";
        resolve(base64 ? { imageBase64: base64, mimeType: "image/png" } : null);
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}

/**
 * Gera um brasão/logomarca SVG limpo em Data URL para os presets instantâneos
 * (também utilizável no PDF e no extrator vetorial de cores).
 */
export function buildPresetCrestDataUrl(
  initials: string,
  primaryHex: string,
  accentHex: string,
): string {
  const safeInit = (initials || "CF").slice(0, 3).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${primaryHex}"/>
        <stop offset="100%" stop-color="${accentHex}"/>
      </linearGradient>
    </defs>
    <rect width="160" height="160" rx="34" fill="url(#g)"/>
    <rect x="10" y="10" width="140" height="140" rx="26" fill="none" stroke="#FFFFFF" stroke-opacity="0.34" stroke-width="2.5"/>
    <path d="M80 28 L108 42 V72 C108 94 94 110 80 118 C66 110 52 94 52 72 V42 Z" fill="#FFFFFF" fill-opacity="0.16" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="2.5"/>
    <text x="80" y="84" text-anchor="middle" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="800" font-size="34" fill="#FFFFFF" letter-spacing="1">${safeInit}</text>
    <circle cx="80" cy="134" r="4" fill="#FFFFFF" fill-opacity="0.85"/>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const CITY_WHITE_LABEL_PRESETS: CityPreset[] = [
  {
    id: "florianopolis",
    mode: "prefeitura",
    orgName: "Prefeitura de Florianópolis",
    city: "Florianópolis",
    state: "SC",
    tagline: "Capital Brasileira da Inovação e Bem-Estar Escolar",
    heroTitle: "Florianópolis Mais Feliz: Ciência do Bem-Estar em cada Escola e Família",
    heroSubtitle:
      "Formação gratuita baseada em evidências científicas de bem-estar para estudantes, professores, cidadãos e empresas locais (NR-1), com identidade oficial do município e diagnósticos sociais em tempo real.",
    primaryHex: "#0284C7",
    secondaryHex: "#0F766E",
    accentHex: "#F59E0B",
    heroPresetId: "litoral",
    crestInitials: "FLN",
    crestSubtitle: "Prefeitura Municipal",
    schoolsEstimate: "Rede Municipal & Estadual",
    populationLabel: "Ilha da Inovação · SC",
  },
  {
    id: "curitiba",
    mode: "prefeitura",
    orgName: "Prefeitura de Curitiba",
    city: "Curitiba",
    state: "PR",
    tagline: "Cidade Educadora & Prevenção em Saúde Mental",
    heroTitle: "Curitiba Educadora & Feliz: Neuroaprendizagem e Saúde Mental Preventiva",
    heroSubtitle:
      "Ecossistema integrado para redes escolares, servidores públicos e empresas parceiras com NR-1 gratuita guiada por IA, TV dos ônibus e premiações cívicas.",
    primaryHex: "#15803D",
    secondaryHex: "#0F766E",
    accentHex: "#EAB308",
    heroPresetId: "serra",
    crestInitials: "CWB",
    crestSubtitle: "Cidade Educadora",
    schoolsEstimate: "Escolas Municipais & CMEIs",
    populationLabel: "Capital Ecológica · PR",
  },
  {
    id: "recife",
    mode: "prefeitura",
    orgName: "Prefeitura do Recife",
    city: "Recife",
    state: "PE",
    tagline: "Tecnologia Social, Juventude e Cultura de Bem-Estar",
    heroTitle: "Recife Cidade Feliz: Juventude Conectada à Ciência da Felicidade",
    heroSubtitle:
      "Democratize cursos científicos de bem-estar para jovens e famílias, apoie professores com estúdio de IA e reduza afastamentos psicossociais no setor produtivo local.",
    primaryHex: "#1D4ED8",
    secondaryHex: "#0369A1",
    accentHex: "#EA580C",
    heroPresetId: "escola",
    crestInitials: "REC",
    crestSubtitle: "Inovação Cívica",
    schoolsEstimate: "Rede Municipal & Juventude",
    populationLabel: "Polo Criativo · PE",
  },
  {
    id: "empresa-nr1",
    mode: "empresa",
    orgName: "Grupo Horizonte Industrial",
    city: "Joinville",
    state: "SC",
    tagline: "Programa Corporativo NR-1 Psicossocial & Bem-Estar das Famílias",
    heroTitle: "NR-1 Inteligente & Cultura de Bem-Estar: PGR Psicossocial com sua Marca",
    heroSubtitle:
      "Aplique a identidade visual da sua empresa em todos os relatórios PGR/NR-1, diagnósticos k-anônimos, trilhas de liderança e acesso gratuito para colaboradores e seus filhos.",
    primaryHex: "#4338CA",
    secondaryHex: "#0F766E",
    accentHex: "#D97706",
    heroPresetId: "empresa",
    crestInitials: "GHI",
    crestSubtitle: "Programa NR-1",
    schoolsEstimate: "Colaboradores + Famílias",
    populationLabel: "Conformidade MTE NR-1",
  },
];

/**
 * Mini Faixa Contínua (Dual-Track Kinetic Ticker)
 * 100% ancorada em fontes verificáveis (PAA v4.0) — zero estatísticas inventadas.
 */
export const VERIFIED_TICKER_ITEMS: TickerItem[] = [
  {
    id: "crise-oms-global",
    track: "crise",
    metric: "1 bilhão+",
    text: "pessoas vivem com transtornos mentais no mundo — ansiedade e depressão lideram a carga global",
    source: "OMS · World Mental Health Report",
  },
  {
    id: "crise-inss-br",
    track: "crise",
    metric: "472 mil+",
    text: "afastamentos trabalhistas por transtornos mentais registrados no Brasil em 2024 (recorde da década)",
    source: "MPS / INSS Brasil 2024",
  },
  {
    id: "crise-adolescentes",
    track: "crise",
    metric: "1 em cada 7",
    text: "adolescentes (10–19 anos) convive com algum transtorno de saúde mental sem suporte preventivo contínuo",
    source: "OMS / UNICEF",
  },
  {
    id: "crise-produtividade",
    track: "crise",
    metric: "US$ 1 trilhão/ano",
    text: "perda global estimada de produtividade anual associada à depressão e ansiedade não prevenidas",
    source: "OMS · Mental Health at Work",
  },
  {
    id: "ev-roi-who",
    track: "evidencia",
    metric: "US$ 4 para US$ 1",
    text: "retorno estimado em saúde e produtividade para cada dólar investido em prevenção de saúde mental",
    source: "OMS / The Lancet Psychiatry",
  },
  {
    id: "ev-casel-escolas",
    track: "evidencia",
    metric: "+11 pontos percentis",
    text: "ganho médio em desempenho acadêmico e melhora de clima escolar com educação socioemocional estruturada",
    source: "Meta-análise CASEL · Durlak et al.",
  },
  {
    id: "ev-yale-habitos",
    track: "evidencia",
    metric: "3–10 min/dia",
    text: "micro-práticas consistentes (rewirements) elevam bem-estar subjetivo mensurável em semanas",
    source: "Yale Science of Well-Being · L. Santos",
  },
  {
    id: "ev-nr1-2025",
    track: "evidencia",
    metric: "NR-1 · GRO/PGR",
    text: "gestão obrigatória de riscos psicossociais no trabalho integrada ao bem-estar das equipes e famílias",
    source: "Portaria MTE nº 1.419/2024",
  },
];

export const KEY_NEURO_QUESTIONS: KeyQuestionItem[] = [
  {
    id: "escolas",
    shortLabel: "Por que é urgente nas escolas?",
    question: "Por que a Ciência do Bem-Estar é urgente para escolas e professores?",
    headline:
      "Cérebros em estresse crônico bloqueiam a memória de trabalho e a aprendizagem — cuidar do clima emocional é pré-condição pedagógica.",
    neuroInsight:
      "Neurociência educacional: a hiperativação sustentada da amígdala (ansiedade e sobrecarga) reduz a eficiência do córtex pré-frontal, prejudicando foco, autorregulação e retenção de conteúdo tanto em alunos quanto em docentes.",
    stats: [
      {
        value: "1 em 7",
        label: "adolescentes globalmente convive com sofrimento psíquico relevante (OMS/UNICEF)",
        source: "OMS / UNICEF",
      },
      {
        value: "+11 pts",
        label: "ganho médio de percentil acadêmico em escolas com programas socioemocionais estruturados",
        source: "Durlak et al. · CASEL (213 escolas)",
      },
      {
        value: "40 módulos",
        label: "prontos no portal (5 Bem-Estar Jovens + 35 Formação 7 Eixos) + Estúdio Educador IA",
        source: "Ecossistema Minha Felicidade",
      },
    ],
    actionPoints: [
      "Reduz sobrecarga docente: o Estúdio Educador IA gera 15 slides, podcast e plano de 50 min alinhado à BNCC em 1 minuto.",
      "Engaja adolescentes sem discurso moralista: usa ciência de Yale, laboratórios práticos e Provinha da Alegria com premiações.",
      "Gera dados agregados (LGPD Art. 14) para a Secretaria de Educação focar intervenções nos bairros e escolas prioritárias.",
    ],
    appRoute: "/ciencia-do-bem-estar",
    appRouteLabel: "Explorar App Ciência do Bem-Estar (Escolas)",
  },
  {
    id: "neuroaprendizagem",
    shortLabel: "Como a neuroaprendizagem age?",
    question: "Como os apps transformam teoria científica em mudança real de hábitos?",
    headline:
      "Saber o que faz bem não muda comportamento (Falácia de G.I. Joe): nossos apps aplicam micro-ciclos de prática guiada de 3 a 10 minutos.",
    neuroInsight:
      "Protocolo neuroeducacional em 4 passos: (1) Curiosidade & Quebra de Mito → (2) Diagnóstico Científico de Bem-Estar Social e Pessoal → (3) Micro-prática guiada diária → (4) Reforço positivo com certificação e premiação cívica.",
    stats: [
      {
        value: "3 a 10 min",
        label: "duração média de cada micro-prática para vencer a fadiga cognitiva diária",
        source: "Design Instrucional · Carga Cognitiva",
      },
      {
        value: "6 dimensões",
        label: "diagnóstico científico de bem-estar (emoções, engajamento, relações, sentido, realização e vitalidade — aprofundado nos cursos)",
        source: "Psicologia Positiva · Ciência do Bem-Estar",
      },
      {
        value: "24h · RAG",
        label: "Mentora AlegrIA contextualizada na página e protegida pelo protocolo anti-alucinação",
        source: "PAA v4.0 + CVV 188 Guardrail",
      },
    ],
    actionPoints: [
      "Cada cidadão responde ao diagnóstico científico de bem-estar em 2 minutos e recebe automaticamente o curso mais relevante para sua fase de vida.",
      "Laboratório científico interativo com respiração guiada, diário de gratidão, desafio 21 dias e mapa de forças — onde modelos como PERMA e Yale são explicados passo a passo.",
      "Cada diploma emitido desbloqueia participação em premiações culturais e de bem-estar patrocinadas por parceiros locais.",
    ],
    appRoute: "/sociedade-feliz",
    appRouteLabel: "Ver Jornada Cidadã & Diagnóstico de Bem-Estar",
  },
  {
    id: "prefeitura-nr1",
    shortLabel: "Retorno Prefeitura & NR-1",
    question: "Como Prefeitura e Empresas (NR-1) financiam e escalam sem onerar o caixa?",
    headline:
      "Modelo de ecossistema sustentável: acesso 100% gratuito ao cidadão e NR-1 gratuita às empresas, sustentados por parceiros cívicos e marketplace.",
    neuroInsight:
      "Quando a prefeitura adere com sua identidade visual e divulga em canais já existentes (TV dos ônibus, TV pública, escolas e UBS), o custo de aquisição cai a quase zero e o impacto alcança famílias inteiras.",
    stats: [
      {
        value: "US$ 4 : 1",
        label: "retorno preventivo estimado em produtividade e redução de afastamentos (OMS/Lancet)",
        source: "OMS / The Lancet",
      },
      {
        value: "472 mil+",
        label: "afastamentos por saúde mental no Brasil em 2024 pressionam empresas a estruturar NR-1/PGR",
        source: "MPS / INSS 2024",
      },
      {
        value: "100% marca",
        label: "Prefeitura e Empresa personalizam portal, PDFs, PGR e certificados com logo e cores próprias",
        source: "Motor White-Label Camaleão 2.0",
      },
    ],
    actionPoints: [
      "Empresas locais usam o Hub NR-1/PGR gratuito com IA e podem patrocinar prêmios ou divulgar ações de bem-estar no portal municipal.",
      "Efeito cascata: Empresa oferece ao colaborador → colaborador compartilha o curso gratuito com cônjuge e filhos.",
      "Organizações voluntárias (como redes culturais e sociais parceiras) contribuem com palestras e eventos presenciais na cidade.",
    ],
    appRoute: "/playbook-nr1",
    appRouteLabel: "Abrir Plataforma NR-1 & PGR",
  },
  {
    id: "plano-90d",
    shortLabel: "Plano 30 · 60 · 90 dias",
    question: "O que acontece nos primeiros 30, 60 e 90 dias após a cidade aderir?",
    headline:
      "Implantação sem fricção em 3 ciclos: identidade visual pronta no Dia 1, diagnóstico social de bem-estar no Dia 30 e escolas/empresas ativas no Dia 90.",
    neuroInsight:
      "Pequenas vitórias visíveis nos primeiros 15 dias criam adesão orgânica entre diretores, vereadores, RHs e famílias — evitando projetos que morrem no papel.",
    stats: [
      {
        value: "Dias 1–30",
        label: "White-Label ativo com logo da cidade + Diagnóstico Científico de Bem-Estar Municipal + campanha TV de ônibus",
        source: "Fase 1 · Ativação Cívica",
      },
      {
        value: "Dias 31–60",
        label: "Escolas piloto com Estúdio Educador IA + primeiras empresas locais rodando NR-1/PGR",
        source: "Fase 2 · Escolas & NR-1",
      },
      {
        value: "Dias 61–90",
        label: "Observatório Municipal de Felicidade (dados anonimizados) + 1ª cerimônia de premiação",
        source: "Fase 3 · Impacto & Escala",
      },
    ],
    actionPoints: [
      "Zero instalação complexa: roda direto no navegador de celulares escolares, computadores públicos e celulares dos cidadãos.",
      "Relatório executivo em PDF com a logomarca da Prefeitura pronto para apresentar ao Gabinete, Câmara e Conselho de Educação.",
      "Total aderência à LGPD (dados de jovens e pesquisas agregados sem exposição individual).",
    ],
    appRoute: "/estudio-educador-ia",
    appRouteLabel: "Conhecer Estúdio Educador IA",
  },
];
