import { test } from "vitest";
import assert from "node:assert/strict";
import {
  buildPresetCrestDataUrl,
  CITY_WHITE_LABEL_PRESETS,
  deriveWhiteLabelPalette,
  extractBrandColorsFromSvgText,
  extractDominantColorsFromRgbaPixels,
  getApcaContrast,
  getContrastRatio,
  hexToOklch,
  hexToRgb,
  hslToHex,
  KEY_NEURO_QUESTIONS,
  oklchToHex,
  rgbToHex,
  rgbToHsl,
  VERIFIED_TICKER_ITEMS,
} from "./brandChameleonEngine";

test("brandChameleonEngine — conversão RGB/Hex/HSL/OKLCH e contraste WCAG + APCA", () => {
  assert.equal(rgbToHex({ r: 15, g: 118, b: 110 }), "#0F766E");
  assert.deepEqual(hexToRgb("#0F766E"), { r: 15, g: 118, b: 110 });
  assert.deepEqual(hexToRgb("#fff"), { r: 255, g: 255, b: 255 });

  // Preto puro vs branco puro deve dar contraste 21:1 e APCA Lc > 100
  assert.equal(getContrastRatio("#000000", "#FFFFFF"), 21);
  assert.ok(Math.abs(getApcaContrast("#FFFFFF", "#000000")) > 100);

  // Roundtrip OKLCH preserva o HEX fiel
  const lch = hexToOklch("#0B1E40");
  const back = oklchToHex(lch);
  assert.equal(back, "#0B1E40");

  const hsl = rgbToHsl({ r: 2, g: 132, b: 199 });
  assert.match(hslToHex(hsl), /^#[0-9A-F]{6}$/);
});

test("brandChameleonEngine — NUNCA gera texto escuro sobre botão médio/escuro (6 casos críticos)", () => {
  const darkOrMediumBrands = [
    "#0B1E40", // Azul marinho prefeitura
    "#15803D", // Verde bandeira
    "#059669", // Esmeralda (armadilha clássica WCAG 2.1!)
    "#D97706", // Laranja queimado (armadilha clássica WCAG 2.1!)
    "#EA580C", // Laranja vibrante
    "#B91C1C", // Vermelho institucional
    "#0891B2", // Ciano/Teal médio
    "#6D28D9", // Roxo inovação
    "#1D4ED8", // Azul royal
  ];

  for (const seed of darkOrMediumBrands) {
    const palette = deriveWhiteLabelPalette(seed);
    assert.equal(
      palette.primaryInk,
      "#FFFFFF",
      `Cor ${seed} (CTA ${palette.primary}) deveria receber texto BRANCO (#FFFFFF), mas recebeu ${palette.primaryInk}`,
    );
    assert.ok(
      palette.contrastRatioPrimary >= 4.5,
      `WCAG esperado >= 4.5 para ${seed} -> ${palette.primary}, obtido ${palette.contrastRatioPrimary}`,
    );
    assert.ok(
      palette.apcaLcPrimary >= 66,
      `APCA Lc esperado >= 66 para ${seed} -> ${palette.primary}, obtido ${palette.apcaLcPrimary}`,
    );
    assert.equal(palette.primaryRaw, seed, "HEX fiel original (primaryRaw) nunca deve ser perdido");
    assert.ok(
      getContrastRatio(palette.textOnLight, "#FAF9F6") >= 4.5,
      `textOnLight (${palette.textOnLight}) deve ter contraste >= 4.5 sobre #FAF9F6`,
    );
    assert.ok(
      getContrastRatio(palette.primaryBright, "#0D1422") >= 5.0,
      `primaryBright (${palette.primaryBright}) deve ter contraste >= 5.0 sobre #0D1422`,
    );
  }

  // Azul marinho institucional (#0B1E40) já atende branco AAA -> deve manter 100% do HEX original no CTA!
  const navyPalette = deriveWhiteLabelPalette("#0B1E40", "#F5C400");
  assert.equal(navyPalette.primary, "#0B1E40");
  assert.equal(navyPalette.primaryInk, "#FFFFFF");
  assert.equal(navyPalette.wcagLevel, "AAA");
});

test("brandChameleonEngine — amarelos solares (#FDBC2D, #FACC15, #F59E0B) preservam a cor exata no CTA com texto grafite AAA e textOnLight legível", () => {
  for (const yellowHex of ["#FDBC2D", "#FACC15", "#F59E0B"]) {
    const goldPalette = deriveWhiteLabelPalette(yellowHex, "#C32262", "#15BBBC");
    assert.equal(goldPalette.primaryRaw, yellowHex);
    assert.equal(
      goldPalette.primary,
      yellowHex,
      `CTA deveria preservar o amarelo fiel ${yellowHex}, mas virou ${goldPalette.primary}`,
    );
    assert.equal(goldPalette.primaryInk, "#09111C");
    assert.ok(goldPalette.contrastRatioPrimary >= 7.0);
    assert.equal(goldPalette.wcagLevel, "AAA");
    assert.ok(goldPalette.apcaLcPrimary >= 60);
    // Texto/ícone sobre fundo claro NÃO pode ficar amarelo ilegível sobre branco!
    assert.ok(
      getContrastRatio(goldPalette.textOnLight, "#FAF9F6") >= 4.6,
      `textOnLight para ${yellowHex} deve atingir >= 4.6:1 no claro, obtido ${getContrastRatio(goldPalette.textOnLight, "#FAF9F6")}`,
    );
  }
});

test("brandChameleonEngine — OKLab K-Means++ remove fundo sólido off-white nas bordas e extrai cores fiéis", () => {
  // Imagem 20x20 com borda/fundo off-white (#F3F2EE), símbolo azul marinho (#0E3A75) e faixa dourada (#E8A317)
  const w = 20;
  const h = 20;
  const pixels = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      let r = 243;
      let g = 242;
      let b = 238;
      if (x >= 4 && x <= 12 && y >= 4 && y <= 15) {
        r = 14;
        g = 58;
        b = 117; // #0E3A75
      } else if (x >= 13 && x <= 16 && y >= 5 && y <= 14) {
        r = 232;
        g = 163;
        b = 23; // #E8A317
      }
      pixels[idx] = r;
      pixels[idx + 1] = g;
      pixels[idx + 2] = b;
      pixels[idx + 3] = 255;
    }
  }

  const extracted = extractDominantColorsFromRgbaPixels(pixels, w, h);
  const pRgb = hexToRgb(extracted.primary);
  assert.ok(pRgb.b > 95 && pRgb.r < 35, `Esperado azul marinho #0E3A75, obtido ${extracted.primary}`);
  assert.ok(extracted.secondary, "Esperado dourado secundário extraído");
  const sRgb = hexToRgb(extracted.secondary!);
  assert.ok(sRgb.r > 200 && sRgb.g > 130 && sRgb.b < 60, `Esperado dourado #E8A317, obtido ${extracted.secondary}`);
  assert.equal(extracted.logoPlateMode, "light");
});

test("brandChameleonEngine — detecta logo branca/clara em PNG transparente para aplicar Safe-Plate escuro", () => {
  const w = 16;
  const h = 16;
  const pixels = new Uint8ClampedArray(w * h * 4);
  for (let y = 4; y < 12; y++) {
    for (let x = 4; x < 12; x++) {
      const idx = (y * w + x) * 4;
      // Logo predominantemente branca + detalhe dourado claro
      if (x < 10) {
        pixels[idx] = 250;
        pixels[idx + 1] = 250;
        pixels[idx + 2] = 252;
        pixels[idx + 3] = 255;
      } else {
        pixels[idx] = 248;
        pixels[idx + 1] = 212;
        pixels[idx + 2] = 90;
        pixels[idx + 3] = 255;
      }
    }
  }
  const extracted = extractDominantColorsFromRgbaPixels(pixels, w, h);
  assert.equal(extracted.logoPlateMode, "dark");
});

test("brandChameleonEngine — parser vetorial SVG extrai códigos HEX exatos sem perda", () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <rect width="100" height="100" fill="#FFFFFF"/>
    <path d="M10 10 H90 V90 H10 Z" fill="#0B3D91"/>
    <circle cx="50" cy="50" r="24" fill="#F2A900"/>
    <rect x="20" y="70" width="60" height="12" fill="#008751"/>
  </svg>`;
  const res = extractBrandColorsFromSvgText(svg);
  assert.ok(res);
  assert.equal(res!.sourceMethod, "svg-vector");
  const hexes = res!.swatches.map((s) => s.hex);
  assert.ok(hexes.includes("#0B3D91"));
  assert.ok(hexes.includes("#F2A900"));
  assert.ok(hexes.includes("#008751"));
});

test("brandChameleonEngine — presets, mini-faixa verificada e perguntas-chave íntegros", () => {
  assert.ok(CITY_WHITE_LABEL_PRESETS.length >= 4);
  assert.ok(CITY_WHITE_LABEL_PRESETS.some((p) => p.mode === "prefeitura"));
  assert.ok(CITY_WHITE_LABEL_PRESETS.some((p) => p.mode === "empresa"));

  const crest = buildPresetCrestDataUrl("FLN", "#0284C7", "#F59E0B");
  assert.ok(crest.startsWith("data:image/svg+xml"));

  const criseItems = VERIFIED_TICKER_ITEMS.filter((i) => i.track === "crise");
  const evItems = VERIFIED_TICKER_ITEMS.filter((i) => i.track === "evidencia");
  assert.ok(criseItems.length >= 3 && evItems.length >= 3);
  assert.ok(KEY_NEURO_QUESTIONS.some((q) => q.id === "escolas"));
});
