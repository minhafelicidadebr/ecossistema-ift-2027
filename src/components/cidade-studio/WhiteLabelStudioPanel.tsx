import { useEffect, useRef, useState } from "react";
import {
  Building2,
  Check,
  Cloud,
  Copy,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Landmark,
  Loader2,
  LogIn,
  Palette,
  RefreshCw,
  Share2,
  Sparkles,
  Upload,
  Wand2,
} from "lucide-react";
import {
  buildPresetCrestDataUrl,
  CITY_WHITE_LABEL_PRESETS,
  deriveWhiteLabelPalette,
  extractPaletteFromLogoDataUrl,
  rasterizeLogoForVisionApi,
  type CityPreset,
  type TenantMode,
  type WhiteLabelPalette,
} from "@/lib/cidade-studio/brandChameleonEngine";
import { HERO_STUDIO_SCENES, resolveHeroScene } from "@/lib/cidade-studio/heroScenes";
import {
  loadMyWhiteLabelProfilesFromCloud,
  saveWhiteLabelProfileToCloud,
  type SavedWhiteLabelProfile,
} from "@/lib/cidade-studio/whiteLabelCloudStore";
import { useFirebase } from "@/contexts/FirebaseContext";

export interface WhiteLabelBrandState {
  mode: TenantMode;
  orgName: string;
  city: string;
  state: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPresetId: string;
  crestInitials: string;
  logoDataUrl: string;
  customHeroDataUrl: string | null;
}

interface ArtBriefResult {
  heroPromptEn: string;
  busTvPromptEn: string;
  schoolMuralPromptEn: string;
  lightingNotesPt: string;
  suggestedHeadlinePt: string;
  suggestedSubheadlinePt: string;
}

interface WhiteLabelStudioPanelProps {
  brand: WhiteLabelBrandState;
  palette: WhiteLabelPalette;
  isDark: boolean;
  diagnosticSummary: string;
  onBrandChange: (patch: Partial<WhiteLabelBrandState>) => void;
  onPaletteChange: (next: WhiteLabelPalette) => void;
  onApplyPreset: (preset: CityPreset) => void;
  onDownloadBrandedPdf: () => Promise<void>;
  downloadingPdf: boolean;
}

const MAX_LOGO_BYTES = 3 * 1024 * 1024;
const MAX_HERO_BYTES = 4 * 1024 * 1024;
const ALLOWED_IMAGE_MIME = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
]);

function drawWrappedCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number,
): number {
  const words = text.split(/\s+/);
  let line = "";
  let currentY = y;
  let rendered = 0;

  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      rendered += 1;
      if (rendered >= maxLines) return currentY;
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line && rendered < maxLines) {
    ctx.fillText(line, x, currentY);
  }
  return currentY;
}

export default function WhiteLabelStudioPanel({
  brand,
  palette,
  isDark,
  diagnosticSummary,
  onBrandChange,
  onPaletteChange,
  onApplyPreset,
  onDownloadBrandedPdf,
  downloadingPdf,
}: WhiteLabelStudioPanelProps) {
  const { user, signInWithGoogle } = useFirebase();
  const logoInputRef = useRef<HTMLInputElement | null>(null);
  const heroInputRef = useRef<HTMLInputElement | null>(null);

  const [mirrorTab, setMirrorTab] = useState<"portal" | "pdf" | "certificado">("portal");
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [extracting, setExtracting] = useState(false);
  const [showNr1Glossary, setShowNr1Glossary] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Studio Poster 16:9 Canvas Exporter + AI Art Director
  const [sceneFocus, setSceneFocus] = useState(
    "Avenida arborizada e escola moderna ao pôr do sol com famílias e estudantes sorrindo",
  );
  const [generatingArt, setGeneratingArt] = useState(false);
  const [artBrief, setArtBrief] = useState<ArtBriefResult | null>(null);
  const [artError, setArtError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [exportingPoster, setExportingPoster] = useState(false);

  // Cloud Persistence (Google Login -> Firestore /whiteLabelProfiles)
  const [savingCloud, setSavingCloud] = useState(false);
  const [cloudNotice, setCloudNotice] = useState<string | null>(null);
  const [savedProfiles, setSavedProfiles] = useState<SavedWhiteLabelProfile[]>([]);
  const [loadingProfiles, setLoadingProfiles] = useState(false);

  // Skill Diretor de Arte IA (Visão Multimodal da Logomarca)
  const [analyzingLogoAi, setAnalyzingLogoAi] = useState(false);
  const [logoAiError, setLogoAiError] = useState<string | null>(null);

  const accentColor = isDark ? palette.primaryBright : palette.textOnLight;

  useEffect(() => {
    if (!user) {
      setSavedProfiles([]);
      return;
    }
    let cancelled = false;
    setLoadingProfiles(true);
    loadMyWhiteLabelProfilesFromCloud(user.uid)
      .then((list) => {
        if (!cancelled) setSavedProfiles(list);
      })
      .catch(() => {
        // Error handled by handleFirestoreError
      })
      .finally(() => {
        if (!cancelled) setLoadingProfiles(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  const handleLogoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadNotice(null);
    setLogoAiError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ALLOWED_IMAGE_MIME.has(file.type)) {
      setUploadNotice("Formato não suportado. Envie PNG, JPG, WebP ou SVG da logomarca.");
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      setUploadNotice("Arquivo excede 3 MB. Envie uma logomarca otimizada até 3 MB.");
      return;
    }

    setExtracting(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        setExtracting(false);
        return;
      }
      const nextPalette = await extractPaletteFromLogoDataUrl(dataUrl);
      onBrandChange({ logoDataUrl: dataUrl });
      onPaletteChange(nextPalette);
      const swatchSummary = nextPalette.extractedSwatches
        .slice(0, 3)
        .map((s) => `${s.hex} (${s.coveragePct}%)`)
        .join(" · ");
      setUploadNotice(
        `Cores fiéis extraídas em OKLab: ${swatchSummary} — CTA calibrado em APCA Lc ${nextPalette.apcaLcPrimary} (WCAG ${nextPalette.wcagLevel} ${nextPalette.contrastRatioPrimary}:1).`,
      );
      setExtracting(false);
    };
    reader.onerror = () => {
      setUploadNotice("Não foi possível ler o arquivo da logomarca.");
      setExtracting(false);
    };
    reader.readAsDataURL(file);
  };

  // UX Idea 2: Simulador 1-clique com brasão institucional multicolorido real (Azul Marinho + Ouro + Teal)
  const handleSimulatedLogoSample = async () => {
    setUploadNotice(null);
    setLogoAiError(null);
    setExtracting(true);
    try {
      const sampleCrest = buildPresetCrestDataUrl(
        brand.city.slice(0, 3).toUpperCase() || "MFT",
        "#0B3D91",
        "#E8A317",
      );
      const extracted = await extractPaletteFromLogoDataUrl(sampleCrest);
      onBrandChange({ logoDataUrl: sampleCrest });
      onPaletteChange(extracted);
      setUploadNotice(
        `Brasão analisado fielmente (${extracted.primaryRaw} + ${extracted.secondaryRaw}) — CTA com contraste APCA Lc ${extracted.apcaLcPrimary} (WCAG ${extracted.wcagLevel} ${extracted.contrastRatioPrimary}:1).`,
      );
    } finally {
      setExtracting(false);
    }
  };

  // Skill Diretor de Arte IA (Visão Multimodal Gemini para classificar hierarquia 60-30-10 da logomarca)
  const handleAnalyzeLogoWithVisionAi = async () => {
    setLogoAiError(null);
    setAnalyzingLogoAi(true);
    try {
      const raster = await rasterizeLogoForVisionApi(brand.logoDataUrl);
      if (!raster) {
        setLogoAiError("Não foi possível preparar a imagem da logomarca para análise visual.");
        return;
      }
      const candidateSwatches = palette.extractedSwatches.slice(0, 5).map((s) => ({
        hex: s.hex,
        coveragePct: s.coveragePct,
      }));
      const res = await fetch("/api/city-studio/analyze-logo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: raster.imageBase64,
          mimeType: raster.mimeType,
          candidateSwatches,
          orgName: brand.orgName,
          mode: brand.mode,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        analysis?: {
          primaryHex: string;
          secondaryHex?: string;
          accentHex?: string;
          logoPlateMode: "light" | "dark" | "neutral";
          artDirectionNotePt: string;
        };
      } | null;

      if (!res.ok || !data?.ok || !data.analysis) {
        setLogoAiError(
          data?.error || "Não foi possível refinar a logomarca com a IA visual agora.",
        );
        return;
      }

      const next = deriveWhiteLabelPalette(
        data.analysis.primaryHex,
        data.analysis.secondaryHex || palette.secondaryRaw,
        data.analysis.accentHex || palette.accentRaw,
        {
          logoPlateMode: data.analysis.logoPlateMode,
          extractedSwatches: palette.extractedSwatches,
          customAuditNote: data.analysis.artDirectionNotePt,
        },
      );
      onPaletteChange(next);
      setUploadNotice(`Direção de Arte IA aplicada: ${data.analysis.artDirectionNotePt}`);
    } catch {
      setLogoAiError("Falha de rede ao consultar o Diretor de Arte IA. Tente novamente.");
    } finally {
      setAnalyzingLogoAi(false);
    }
  };

  const handlePromoteSwatchToPrimary = (hex: string) => {
    const others = palette.extractedSwatches.filter(
      (s) => s.hex.toUpperCase() !== hex.toUpperCase(),
    );
    const nextSecondary = others[0]?.hex ?? palette.secondaryRaw;
    const nextAccent = others[1]?.hex ?? palette.accentRaw;
    const updatedSwatches = palette.extractedSwatches.map((s) => {
      if (s.hex.toUpperCase() === hex.toUpperCase()) return { ...s, role: "primary" as const };
      if (s.hex.toUpperCase() === nextSecondary.toUpperCase())
        return { ...s, role: "secondary" as const };
      if (s.hex.toUpperCase() === nextAccent.toUpperCase()) return { ...s, role: "accent" as const };
      return { ...s, role: "extra" as const };
    });

    const next = deriveWhiteLabelPalette(hex, nextSecondary, nextAccent, {
      logoPlateMode: palette.logoPlateMode,
      extractedSwatches: updatedSwatches,
    });
    onPaletteChange(next);
    setUploadNotice(
      `Cor fiel ${hex} promovida a Primária · CTA calibrado (APCA Lc ${next.apcaLcPrimary} · WCAG ${next.wcagLevel} ${next.contrastRatioPrimary}:1).`,
    );
  };

  const handleHeroPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadNotice(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ALLOWED_IMAGE_MIME.has(file.type) || file.type === "image/svg+xml") {
      setUploadNotice("Envie uma fotografia PNG, JPG ou WebP para o fundo do Hero.");
      return;
    }
    if (file.size > MAX_HERO_BYTES) {
      setUploadNotice("Fotografia excede 4 MB. Otimize a imagem e tente novamente.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (dataUrl) {
        onBrandChange({ customHeroDataUrl: dataUrl });
        setUploadNotice("Fotografia própria aplicada ao Hero cinematográfico.");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleManualPrimaryColor = (hex: string) => {
    onPaletteChange(
      deriveWhiteLabelPalette(hex, palette.secondaryRaw, palette.accentRaw, {
        logoPlateMode: palette.logoPlateMode,
        extractedSwatches: palette.extractedSwatches,
      }),
    );
  };

  const handleManualSecondaryColor = (hex: string) => {
    onPaletteChange(
      deriveWhiteLabelPalette(palette.primaryRaw, hex, palette.accentRaw, {
        logoPlateMode: palette.logoPlateMode,
        extractedSwatches: palette.extractedSwatches,
      }),
    );
  };

  const handleManualAccentColor = (hex: string) => {
    onPaletteChange(
      deriveWhiteLabelPalette(palette.primaryRaw, palette.secondaryRaw, hex, {
        logoPlateMode: palette.logoPlateMode,
        extractedSwatches: palette.extractedSwatches,
      }),
    );
  };

  // UX Idea 5: Resumo Executivo pronto para WhatsApp do Gabinete / Diretoria
  const handleCopyWhatsAppExecutiveSummary = async () => {
    const place = `${brand.city}/${brand.state}`;
    const modeLabel =
      brand.mode === "prefeitura"
        ? "Programa Cidade Feliz (Escolas, Cidadãos & Empresas NR-1)"
        : "Programa Corporativo NR-1 Psicossocial & Bem-Estar das Famílias";
    const summaryText = [
      `*${brand.orgName}* · ${modeLabel} (${place})`,
      ``,
      `${brand.heroTitle}`,
      `Identidade White-Label calibrada: ${palette.primary} / ${palette.secondary} (WCAG ${palette.wcagLevel}).`,
      diagnosticSummary
        ? `Síntese territorial: ${diagnosticSummary.slice(0, 260)}...`
        : `Inclui Ciência do Bem-Estar para Escolas (5 módulos + Estúdio Educador IA), Formação Ciência da Felicidade (35 módulos + Diagnóstico Científico de Bem-Estar Social), NR-1/PGR gratuito e Mentora AlegrIA 24h.`,
      ``,
      `Realização técnica: Instituto Felicidade para Todos (Recorde Mundial FIB · 110.000+ pessoas pesquisadas · 219+ municípios) · felicidadeparatodos.com.br · (61) 3550-8779`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2600);
    } catch {
      // ignore clipboard permissions
    }
  };

  const handleExportStudioPosterPng = async () => {
    setExportingPoster(true);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1600;
      canvas.height = 900;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const sceneSrc = brand.customHeroDataUrl || resolveHeroScene(brand.heroPresetId).src;

      const loadImage = (src: string) =>
        new Promise<HTMLImageElement | null>((resolve) => {
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = src;
        });

      const [bgImg, logoImg] = await Promise.all([
        loadImage(sceneSrc),
        brand.logoDataUrl ? loadImage(brand.logoDataUrl) : Promise.resolve(null),
      ]);

      ctx.fillStyle = "#070B12";
      ctx.fillRect(0, 0, 1600, 900);

      if (bgImg) {
        const scale = Math.max(1600 / bgImg.width, 900 / bgImg.height);
        const w = bgImg.width * scale;
        const h = bgImg.height * scale;
        ctx.drawImage(bgImg, (1600 - w) / 2, (900 - h) / 2, w, h);
      }

      const scrim = ctx.createLinearGradient(0, 0, 1600, 900);
      scrim.addColorStop(0, "rgba(7, 11, 18, 0.90)");
      scrim.addColorStop(0.55, "rgba(7, 11, 18, 0.68)");
      scrim.addColorStop(1, "rgba(7, 11, 18, 0.88)");
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, 1600, 900);

      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= 1600; gx += 80) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, 900);
        ctx.stroke();
      }
      for (let gy = 0; gy <= 900; gy += 80) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(1600, gy);
        ctx.stroke();
      }

      ctx.fillStyle = palette.primary;
      ctx.fillRect(0, 0, 900, 12);
      ctx.fillStyle = palette.secondary;
      ctx.fillRect(900, 0, 420, 12);
      ctx.fillStyle = palette.accent;
      ctx.fillRect(1320, 0, 280, 12);

      if (logoImg) {
        ctx.fillStyle = "rgba(255,255,255,0.96)";
        ctx.beginPath();
        ctx.roundRect(96, 92, 116, 116, 22);
        ctx.fill();
        const lScale = Math.min(92 / logoImg.width, 92 / logoImg.height);
        const lw = logoImg.width * lScale;
        const lh = logoImg.height * lScale;
        ctx.drawImage(logoImg, 96 + (116 - lw) / 2, 92 + (116 - lh) / 2, lw, lh);
      }

      const headerX = logoImg ? 242 : 96;
      ctx.fillStyle = palette.primaryBright;
      ctx.font = "700 22px 'Plus Jakarta Sans', Arial, sans-serif";
      ctx.fillText(
        brand.mode === "prefeitura"
          ? `CIDADE FELIZ · ${brand.city.toUpperCase()} / ${brand.state.toUpperCase()}`
          : `NR-1 PSICOSSOCIAL & BEM-ESTAR · ${brand.city.toUpperCase()}`,
        headerX,
        134,
      );

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 36px 'Plus Jakarta Sans', Arial, sans-serif";
      ctx.fillText(brand.orgName, headerX, 184);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 62px 'Plus Jakarta Sans', Arial, sans-serif";
      const endY = drawWrappedCanvasText(ctx, brand.heroTitle, 96, 345, 1340, 76, 3);

      ctx.fillStyle = "#CBD5E1";
      ctx.font = "400 30px 'Plus Jakarta Sans', Arial, sans-serif";
      drawWrappedCanvasText(ctx, brand.heroSubtitle, 96, endY + 72, 1220, 44, 3);

      ctx.fillStyle = palette.primary;
      ctx.beginPath();
      ctx.roundRect(96, 760, 460, 68, 14);
      ctx.fill();
      ctx.fillStyle = palette.primaryInk;
      ctx.font = "700 24px 'Plus Jakarta Sans', Arial, sans-serif";
      ctx.fillText("Acesse grátis · Instituto Felicidade para Todos", 124, 802);

      ctx.fillStyle = "#94A3B8";
      ctx.font = "600 20px monospace";
      ctx.fillText(
        `Paleta ${palette.primary} · ${palette.secondary} · Base Científica PAA v4.0`,
        600,
        802,
      );

      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = url;
      link.download = `hero-studio-${(brand.city || "cidade").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
      link.click();
    } finally {
      setExportingPoster(false);
    }
  };

  const handleGenerateArtBrief = async () => {
    setArtError(null);
    setGeneratingArt(true);
    try {
      const response = await fetch("/api/city-studio/generate-art-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: brand.mode,
          orgName: brand.orgName,
          city: brand.city,
          state: brand.state,
          sceneFocus: sceneFocus.trim() || "Cidade iluminada ao pôr do sol com escolas e famílias",
          primaryHex: palette.primary,
          accentHex: palette.accent,
        }),
      });
      const json = (await response.json()) as {
        ok?: boolean;
        brief?: ArtBriefResult;
        error?: string;
      };
      if (!response.ok || !json.ok || !json.brief) {
        setArtError(json.error || "Não foi possível gerar os prompts cinematográficos agora.");
        return;
      }
      setArtBrief(json.brief);
    } catch {
      setArtError("Erro de conexão ao gerar direção de arte.");
    } finally {
      setGeneratingArt(false);
    }
  };

  const handleCopyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleSaveToCloud = async () => {
    setCloudNotice(null);
    if (!user) {
      try {
        await signInWithGoogle();
      } catch {
        setCloudNotice("Login com Google cancelado ou indisponível neste navegador.");
      }
      return;
    }
    setSavingCloud(true);
    try {
      await saveWhiteLabelProfileToCloud(user.uid, {
        mode: brand.mode,
        orgName: brand.orgName,
        city: brand.city,
        state: brand.state,
        tagline: brand.tagline,
        heroTitle: brand.heroTitle,
        heroSubtitle: brand.heroSubtitle,
        primaryHex: palette.primary,
        secondaryHex: palette.secondary,
        accentHex: palette.accent,
        heroPresetId: brand.heroPresetId,
        crestInitials: brand.crestInitials,
        diagnosticSummary,
      });
      const refreshed = await loadMyWhiteLabelProfilesFromCloud(user.uid);
      setSavedProfiles(refreshed);
      setCloudNotice(`Identidade "${brand.orgName}" salva com segurança na sua conta Google.`);
    } catch {
      setCloudNotice(
        "Não foi possível salvar na nuvem agora. Verifique sua conexão e tente novamente.",
      );
    } finally {
      setSavingCloud(false);
    }
  };

  const handleRestoreCloudProfile = (saved: SavedWhiteLabelProfile) => {
    onBrandChange({
      mode: saved.mode,
      orgName: saved.orgName,
      city: saved.city,
      state: saved.state,
      tagline: saved.tagline,
      heroTitle: saved.heroTitle,
      heroSubtitle: saved.heroSubtitle,
      heroPresetId: saved.heroPresetId,
      crestInitials: saved.crestInitials,
      customHeroDataUrl: null,
    });
    onPaletteChange(
      deriveWhiteLabelPalette(saved.primaryHex, saved.secondaryHex, saved.accentHex),
    );
    setCloudNotice(`Perfil "${saved.orgName}" carregado da nuvem.`);
  };

  const activeHeroSrc = brand.customHeroDataUrl || resolveHeroScene(brand.heroPresetId).src;
  const activeHeroAlt = brand.customHeroDataUrl
    ? `Fotografia institucional enviada por ${brand.orgName}`
    : resolveHeroScene(brand.heroPresetId).alt;

  const panelCardClass = isDark
    ? "rounded-2xl border border-white/10 bg-[#0D1422]/90"
    : "rounded-2xl border border-slate-200/90 bg-white shadow-[0_12px_34px_-22px_rgba(15,23,42,0.14)]";

  const fieldInputClass = isDark
    ? "w-full min-h-[40px] px-3 rounded-xl bg-[#070B12] border border-white/15 text-sm text-white focus:outline-none focus:border-white/40"
    : "w-full min-h-[40px] px-3 rounded-xl bg-[#FAF9F6] border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-slate-500";

  return (
    <section
      id="estudio-white-label"
      data-testid="white-label-studio-section"
      className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
    >
      {/* Cabeçalho da seção */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 mb-2.5">
            <p
              className="text-xs font-semibold tracking-wide transition-colors duration-300"
              style={{ color: accentColor }}
            >
              03. Motor Camaleão White-Label & Estúdio de Mídia In-Page
            </p>
            <button
              type="button"
              onClick={() => setShowNr1Glossary((v) => !v)}
              aria-expanded={showNr1Glossary}
              className={`inline-flex items-center gap-1 text-[11px] font-medium underline underline-offset-2 cursor-pointer ${
                isDark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tradutor técnico (NR-1 & k-anonimato)</span>
            </button>
          </div>

          {showNr1Glossary && (
            <p
              role="note"
              className={`mb-4 text-xs leading-relaxed rounded-xl border p-3.5 ${
                isDark
                  ? "bg-[#0D1422] border-white/10 text-slate-300"
                  : "bg-white border-slate-200 text-slate-700"
              }`}
            >
              <strong>NR-1 (GRO/PGR Psicossocial):</strong> norma do Ministério do Trabalho
              (Portaria nº 1.419/2024) que exige prevenção de estresse, assédio e sobrecarga no
              trabalho. <strong>k-anonimato:</strong> garante que resultados por setor ou escola só
              apareçam de forma agrupada, nunca identificando uma pessoa individualmente.
            </p>
          )}

          <h2
            className={`text-2xl sm:text-4xl font-bold tracking-tight [text-wrap:balance] ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            Envie a logomarca da Prefeitura ou Empresa e veja todo o ecossistema assumir sua
            identidade
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base leading-relaxed ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Nosso extrator cromático lê a logomarca no navegador, calibra contraste acessível WCAG
            em tempo real e aplica suas cores automaticamente no portal, nos relatórios PGR/NR-1,
            nos certificados e nos pôsteres 16:9.
          </p>
        </div>

        {/* Troca rápida Prefeitura vs Empresa NR-1 */}
        <div
          role="group"
          aria-label="Modo institucional"
          className={`inline-flex rounded-xl border p-1 shrink-0 self-start lg:self-auto ${
            isDark
              ? "border-white/15 bg-[#0D1422]"
              : "border-slate-200 bg-white shadow-sm"
          }`}
        >
          <button
            type="button"
            data-testid="mode-toggle-prefeitura"
            onClick={() => onBrandChange({ mode: "prefeitura" })}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
              brand.mode === "prefeitura"
                ? ""
                : isDark
                  ? "text-slate-400 hover:text-white"
                  : "text-slate-600 hover:text-slate-950"
            }`}
            style={
              brand.mode === "prefeitura"
                ? { backgroundColor: palette.primary, color: palette.primaryInk }
                : undefined
            }
          >
            <Landmark className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Prefeitura · Cidade Feliz</span>
          </button>
          <button
            type="button"
            data-testid="mode-toggle-empresa"
            onClick={() => onBrandChange({ mode: "empresa" })}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
              brand.mode === "empresa"
                ? ""
                : isDark
                  ? "text-slate-400 hover:text-white"
                  : "text-slate-600 hover:text-slate-950"
            }`}
            style={
              brand.mode === "empresa"
                ? { backgroundColor: palette.primary, color: palette.primaryInk }
                : undefined
            }
          >
            <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Empresa · NR-1 / PGR</span>
          </button>
        </div>
      </div>

      {/* Grid Principal do Estúdio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Coluna Esquerda (5 cols): Upload de Logo, Presets, Textos & Conta Google */}
        <div className="lg:col-span-5 space-y-5">
          {/* Bloco 1: Logomarca & Extração Automática */}
          <div className={`${panelCardClass} p-5 sm:p-6 space-y-4`}>
            <div className="flex items-center justify-between gap-2">
              <div
                className={`flex items-center gap-2 text-sm font-semibold ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                <Palette
                  className="w-4 h-4 shrink-0"
                  style={{ color: accentColor }}
                  aria-hidden="true"
                />
                <span>1. Logomarca & Extrator de Cores</span>
              </div>
              <span
                data-testid="palette-apca-badge"
                className={`text-[11px] font-mono tabular-nums ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                APCA Lc {palette.apcaLcPrimary} · WCAG {palette.wcagLevel} {palette.contrastRatioPrimary}:1
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div
                data-testid="studio-logo-plate"
                data-plate-mode={palette.logoPlateMode}
                className={`w-16 h-16 rounded-xl p-1.5 shrink-0 flex items-center justify-center border overflow-hidden transition-colors ${
                  palette.logoPlateMode === "dark"
                    ? "bg-[#0B1220] border-slate-700 shadow-sm"
                    : isDark
                      ? "bg-white border-white/20"
                      : "bg-white border-slate-200 shadow-sm"
                }`}
              >
                <img
                  src={brand.logoDataUrl}
                  alt={`Logomarca de ${brand.orgName}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-2 flex-1 min-w-0">
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  onChange={handleLogoFileChange}
                  className="hidden"
                  data-testid="logo-upload-input"
                />
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  disabled={extracting}
                  data-testid="logo-upload-btn"
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90 cursor-pointer"
                  style={{
                    backgroundColor: palette.primary,
                    color: palette.primaryInk,
                  }}
                >
                  {extracting ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Upload className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>Enviar Logomarca (PNG, SVG, JPG)</span>
                </button>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => void handleSimulatedLogoSample()}
                    disabled={extracting}
                    data-testid="simulate-logo-btn"
                    className={`min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      isDark
                        ? "border-white/15 bg-white/[0.03] text-slate-300 hover:border-white/30 hover:text-white"
                        : "border-slate-200 bg-[#FAF9F6] text-slate-700 hover:border-slate-400 hover:text-slate-950"
                    }`}
                  >
                    <Wand2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">Simular brasão</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleAnalyzeLogoWithVisionAi()}
                    disabled={analyzingLogoAi || extracting}
                    data-testid="analyze-logo-vision-btn"
                    className={`min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      isDark
                        ? "border-white/15 bg-white/[0.03] text-slate-200 hover:border-white/35 hover:text-white"
                        : "border-slate-200 bg-white text-slate-800 hover:border-slate-400 hover:text-slate-950"
                    }`}
                  >
                    {analyzingLogoAi ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
                    ) : (
                      <Sparkles
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: accentColor }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="truncate">Diretor de Arte IA</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Cores Fiéis Extraídas da Logomarca (clique para promover qualquer cor a Primária) */}
            {palette.extractedSwatches.length > 0 && (
              <div
                data-testid="extracted-swatches-bar"
                className={`rounded-xl border p-3 space-y-2 ${
                  isDark
                    ? "border-white/10 bg-[#070B12]"
                    : "border-slate-200/90 bg-[#FAF9F6]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span
                    className={`font-semibold ${
                      isDark ? "text-slate-200" : "text-slate-800"
                    }`}
                  >
                    Cores reais da logomarca (clique para definir como Primária)
                  </span>
                  <span className={isDark ? "text-slate-400" : "text-slate-500"}>
                    OKLab fiel
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {palette.extractedSwatches.map((sw) => {
                    const isActivePrimary =
                      sw.hex.toUpperCase() === palette.primaryRaw.toUpperCase();
                    return (
                      <button
                        key={sw.hex}
                        type="button"
                        onClick={() => handlePromoteSwatchToPrimary(sw.hex)}
                        aria-pressed={isActivePrimary}
                        title={`Usar ${sw.hex} (${sw.label}) como cor primária dos CTAs`}
                        className={`px-2 py-1.5 rounded-lg border text-[11px] font-mono inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                          isActivePrimary
                            ? isDark
                              ? "border-white bg-white/10 text-white font-bold"
                              : "border-slate-900 bg-white text-slate-950 font-bold shadow-xs"
                            : isDark
                              ? "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/35"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-sm border border-black/15 shrink-0"
                          style={{ backgroundColor: sw.hex }}
                        />
                        <span>{sw.hex}</span>
                        <span className={isDark ? "text-slate-500" : "text-slate-400"}>
                          {sw.coveragePct}%
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Ajuste Fino Manual (Primária, Secundária, Acento) */}
            <div className="grid grid-cols-3 gap-2.5 pt-0.5">
              <label
                className={`rounded-xl border p-2.5 flex items-center gap-2 cursor-pointer ${
                  isDark
                    ? "border-white/10 bg-[#070B12]"
                    : "border-slate-200/90 bg-[#FAF9F6]"
                }`}
              >
                <input
                  type="color"
                  value={palette.primaryRaw}
                  onChange={(e) => handleManualPrimaryColor(e.target.value)}
                  aria-label="Cor primária da marca"
                  className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer shrink-0"
                />
                <div className="min-w-0">
                  <span
                    className={`block text-[10px] ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Primária
                  </span>
                  <span
                    data-testid="palette-primary-hex"
                    className={`block text-[11px] font-mono truncate ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {palette.primaryRaw}
                  </span>
                </div>
              </label>

              <label
                className={`rounded-xl border p-2.5 flex items-center gap-2 cursor-pointer ${
                  isDark
                    ? "border-white/10 bg-[#070B12]"
                    : "border-slate-200/90 bg-[#FAF9F6]"
                }`}
              >
                <input
                  type="color"
                  value={palette.secondaryRaw}
                  onChange={(e) => handleManualSecondaryColor(e.target.value)}
                  aria-label="Cor secundária da marca"
                  className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer shrink-0"
                />
                <div className="min-w-0">
                  <span
                    className={`block text-[10px] ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Secundária
                  </span>
                  <span
                    className={`block text-[11px] font-mono truncate ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {palette.secondaryRaw}
                  </span>
                </div>
              </label>

              <label
                className={`rounded-xl border p-2.5 flex items-center gap-2 cursor-pointer ${
                  isDark
                    ? "border-white/10 bg-[#070B12]"
                    : "border-slate-200/90 bg-[#FAF9F6]"
                }`}
              >
                <input
                  type="color"
                  value={palette.accentRaw}
                  onChange={(e) => handleManualAccentColor(e.target.value)}
                  aria-label="Cor de acento da marca"
                  className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer shrink-0"
                />
                <div className="min-w-0">
                  <span
                    className={`block text-[10px] ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Acento
                  </span>
                  <span
                    className={`block text-[11px] font-mono truncate ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {palette.accentRaw}
                  </span>
                </div>
              </label>
            </div>

            {/* Skill Guardiã de Identidade Visual: Prévia de Contraste Real (CTA + Claro + Escuro) */}
            <div
              data-testid="visual-identity-skill-audit"
              className={`rounded-xl border p-3 space-y-2 ${
                isDark
                  ? "border-white/10 bg-[#070B12]"
                  : "border-slate-200/90 bg-white"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span
                  className="px-2.5 py-1 rounded-md font-semibold"
                  style={{ backgroundColor: palette.primary, color: palette.primaryInk }}
                >
                  Botão CTA · Lc {palette.apcaLcPrimary}
                </span>
                <span
                  className="px-2.5 py-1 rounded-md font-semibold border border-slate-200 bg-[#FAF9F6]"
                  style={{ color: palette.textOnLight }}
                >
                  Texto no Claro
                </span>
                <span
                  className="px-2.5 py-1 rounded-md font-semibold border border-slate-800 bg-[#0D1422]"
                  style={{ color: palette.primaryBright }}
                >
                  Texto no Escuro
                </span>
              </div>
              <p
                className={`text-[11px] leading-relaxed ${
                  isDark ? "text-slate-400" : "text-slate-600"
                }`}
              >
                {palette.designAuditSummary}
              </p>
            </div>

            {logoAiError && (
              <p
                role="alert"
                className="text-xs rounded-lg p-2.5 leading-relaxed border border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-200"
              >
                {logoAiError}
              </p>
            )}

            {uploadNotice && (
              <p
                role="status"
                className={`text-xs rounded-lg p-2.5 leading-relaxed border ${
                  isDark
                    ? "text-slate-200 bg-white/[0.04] border-white/10"
                    : "text-slate-700 bg-slate-50 border-slate-200"
                }`}
              >
                {uploadNotice}
              </p>
            )}

            {/* Presets de Teste em 1 Clique */}
            <div
              className={`pt-2 border-t space-y-2 ${
                isDark ? "border-white/10" : "border-slate-200/80"
              }`}
            >
              <p
                className={`text-[11px] font-medium ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Ou teste instantaneamente com um modelo pronto:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {CITY_WHITE_LABEL_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    data-testid={`studio-preset-${preset.id}`}
                    onClick={() => onApplyPreset(preset)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-left text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                      isDark
                        ? "border-white/10 bg-[#070B12] hover:border-white/30 text-slate-200"
                        : "border-slate-200 bg-[#FAF9F6] hover:border-slate-400 text-slate-800"
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: preset.primaryHex }}
                    />
                    <span className="truncate font-medium">
                      {preset.mode === "empresa"
                        ? "Empresa NR-1"
                        : `${preset.city}/${preset.state}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bloco 2: Identidade Textual & Hero */}
          <div className={`${panelCardClass} p-5 sm:p-6 space-y-3.5`}>
            <p
              className={`text-sm font-semibold ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              2. Dados da Prefeitura ou Empresa
            </p>

            <div>
              <label
                htmlFor="wl-org"
                className={`block text-xs mb-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}
              >
                Nome Oficial da Instituição
              </label>
              <input
                id="wl-org"
                type="text"
                maxLength={140}
                value={brand.orgName}
                onChange={(e) => onBrandChange({ orgName: e.target.value })}
                className={fieldInputClass}
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="col-span-2">
                <label
                  htmlFor="wl-city"
                  className={`block text-xs mb-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}
                >
                  Cidade
                </label>
                <input
                  id="wl-city"
                  type="text"
                  maxLength={100}
                  value={brand.city}
                  onChange={(e) => onBrandChange({ city: e.target.value })}
                  className={fieldInputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="wl-uf"
                  className={`block text-xs mb-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}
                >
                  UF
                </label>
                <input
                  id="wl-uf"
                  type="text"
                  maxLength={4}
                  value={brand.state}
                  onChange={(e) => onBrandChange({ state: e.target.value.toUpperCase() })}
                  className={`${fieldInputClass} uppercase`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="wl-headline"
                className={`block text-xs mb-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}
              >
                Frase Principal do Hero
              </label>
              <input
                id="wl-headline"
                type="text"
                maxLength={180}
                value={brand.heroTitle}
                onChange={(e) => onBrandChange({ heroTitle: e.target.value })}
                className={fieldInputClass}
              />
            </div>

            <div>
              <label
                htmlFor="wl-subtitle"
                className={`block text-xs mb-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}
              >
                Subtítulo de Valor
              </label>
              <textarea
                id="wl-subtitle"
                rows={3}
                maxLength={320}
                value={brand.heroSubtitle}
                onChange={(e) => onBrandChange({ heroSubtitle: e.target.value })}
                className={`${fieldInputClass} py-2.5 min-h-0 resize-none text-xs sm:text-sm`}
              />
            </div>
          </div>

          {/* Bloco 3: Login do Prefeito / Gestor & Persistência na Nuvem */}
          <div className={`${panelCardClass} p-5 sm:p-6 space-y-3.5`}>
            <div className="flex items-center justify-between gap-2">
              <div
                className={`flex items-center gap-2 text-sm font-semibold ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                <Cloud
                  className="w-4 h-4 shrink-0"
                  style={{ color: accentColor }}
                  aria-hidden="true"
                />
                <span>3. Acesso do Gestor & Compartilhamento</span>
              </div>
              <span
                className={`text-[11px] truncate max-w-[150px] ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {user ? user.displayName || user.email : "Modo Teste Local"}
              </span>
            </div>

            <p
              className={`text-xs leading-relaxed ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Salve a identidade visual na nuvem com login Google ou copie o resumo executivo para
              enviar direto no WhatsApp do gabinete ou da diretoria.
            </p>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                data-testid="cloud-save-brand-btn"
                disabled={savingCloud}
                onClick={() => void handleSaveToCloud()}
                className="flex-1 min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.primaryInk,
                }}
              >
                {savingCloud ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : user ? (
                  <Cloud className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{user ? "Salvar na Nuvem" : "Entrar com Google"}</span>
              </button>

              <button
                type="button"
                data-testid="copy-whatsapp-summary-btn"
                onClick={() => void handleCopyWhatsAppExecutiveSummary()}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  isDark
                    ? "border-white/15 bg-white/[0.04] text-slate-200 hover:border-white/35"
                    : "border-slate-200 bg-[#FAF9F6] text-slate-800 hover:border-slate-400"
                }`}
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                    <span>Resumo copiado</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copiar p/ WhatsApp</span>
                  </>
                )}
              </button>
            </div>

            {cloudNotice && (
              <p
                role="status"
                className={`text-xs rounded-lg p-2.5 ${
                  isDark ? "text-slate-200 bg-white/[0.04]" : "text-slate-700 bg-slate-100"
                }`}
              >
                {cloudNotice}
              </p>
            )}

            {user && (
              <div
                className={`pt-2 border-t space-y-2 ${
                  isDark ? "border-white/10" : "border-slate-200/80"
                }`}
              >
                <p
                  className={`text-[11px] font-medium ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {loadingProfiles
                    ? "Carregando identidades salvas..."
                    : savedProfiles.length > 0
                      ? "Identidades salvas na sua conta:"
                      : "Nenhuma identidade salva ainda na sua conta."}
                </p>
                {savedProfiles.map((sp) => (
                  <button
                    key={sp.profileId}
                    type="button"
                    onClick={() => handleRestoreCloudProfile(sp)}
                    className={`w-full px-3 py-2 rounded-lg border flex items-center justify-between gap-2 text-xs cursor-pointer ${
                      isDark
                        ? "border-white/10 bg-[#070B12] hover:border-white/30 text-slate-200"
                        : "border-slate-200 bg-[#FAF9F6] hover:border-slate-400 text-slate-800"
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: sp.primaryHex }}
                      />
                      <span className="truncate font-medium">{sp.orgName}</span>
                    </span>
                    <span
                      className={`text-[11px] shrink-0 ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {sp.city}/{sp.state}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Coluna Direita (7 cols): Espelho Multi-Artefato + Estúdio de Mídia In-Page */}
        <div className="lg:col-span-7 space-y-6">
          {/* Espelho Multi-Artefato em Tempo Real */}
          <div
            data-testid="live-brand-mirror"
            className={`${panelCardClass} overflow-hidden`}
          >
            <div
              className={`px-5 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
                isDark ? "border-white/10" : "border-slate-200/80"
              }`}
            >
              <div>
                <p
                  className={`text-xs font-semibold ${
                    isDark ? "text-white" : "text-slate-950"
                  }`}
                >
                  Espelho Instantâneo Multi-Artefato
                </p>
                <p className={`text-[11px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  Visualize como sua logomarca e cores se propagam por todo o ecossistema
                </p>
              </div>
              <div
                role="tablist"
                aria-label="Artefato em pré-visualização"
                className={`inline-flex rounded-lg border p-0.5 ${
                  isDark
                    ? "border-white/10 bg-[#070B12]"
                    : "border-slate-200 bg-[#FAF9F6]"
                }`}
              >
                {(
                  [
                    { id: "portal", label: "Portal Web" },
                    { id: "pdf", label: "PDF / PGR" },
                    { id: "certificado", label: "Certificado" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={mirrorTab === t.id}
                    data-testid={`mirror-tab-${t.id}`}
                    onClick={() => setMirrorTab(t.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      mirrorTab === t.id
                        ? ""
                        : isDark
                          ? "text-slate-400 hover:text-white"
                          : "text-slate-600 hover:text-slate-950"
                    }`}
                    style={
                      mirrorTab === t.id
                        ? { backgroundColor: palette.primary, color: palette.primaryInk }
                        : undefined
                    }
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={`p-5 sm:p-6 ${isDark ? "bg-[#070B12]" : "bg-[#F8FAFC]"}`}>
              {mirrorTab === "portal" && (
                <div
                  className={`rounded-xl border overflow-hidden ${
                    isDark
                      ? "border-white/15 bg-[#0B1220]"
                      : "border-slate-200 bg-white shadow-sm"
                  }`}
                >
                  <div className="h-1.5 flex">
                    <div className="w-3/5" style={{ backgroundColor: palette.primaryRaw }} />
                    <div className="w-1/4" style={{ backgroundColor: palette.secondaryRaw }} />
                    <div className="w-[15%]" style={{ backgroundColor: palette.accentRaw }} />
                  </div>
                  <div
                    className={`px-4 py-3 border-b flex items-center justify-between gap-3 ${
                      isDark ? "border-white/10" : "border-slate-100"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-7 h-7 rounded-md p-0.5 shrink-0 flex items-center justify-center border ${
                          palette.logoPlateMode === "dark"
                            ? "bg-[#0B1220] border-slate-700"
                            : "bg-white border-slate-200"
                        }`}
                      >
                        <img
                          src={brand.logoDataUrl}
                          alt={`Miniatura ${brand.orgName}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span
                        className={`text-xs font-bold truncate ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {brand.orgName}
                      </span>
                    </div>
                    <span
                      className="text-[10px] font-semibold px-2.5 py-1 rounded-md shrink-0"
                      style={{
                        backgroundColor: palette.primary,
                        color: palette.primaryInk,
                      }}
                    >
                      Acessar Cursos Grátis
                    </span>
                  </div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={activeHeroSrc}
                      alt={activeHeroAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#070B12]/90 via-[#070B12]/70 to-[#070B12]/35 p-5 flex flex-col justify-end">
                      <p
                        className="text-[11px] font-semibold mb-1"
                        style={{ color: palette.primaryBright }}
                      >
                        {brand.mode === "prefeitura"
                          ? `Cidade Feliz · ${brand.city}/${brand.state}`
                          : `NR-1 Psicossocial · ${brand.city}/${brand.state}`}
                      </p>
                      <h4 className="text-base sm:text-lg font-bold text-white leading-snug max-w-md">
                        {brand.heroTitle}
                      </h4>
                      <p className="text-xs text-slate-200 mt-1.5 line-clamp-2 max-w-md">
                        {brand.heroSubtitle}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {mirrorTab === "pdf" && (
                <div className="rounded-xl border border-slate-300 bg-[#FBFAF7] text-[#0B1220] p-5 space-y-4">
                  <div className="h-1.5 -mx-5 -mt-5 flex">
                    <div className="w-3/5" style={{ backgroundColor: palette.primaryRaw }} />
                    <div className="w-1/4" style={{ backgroundColor: palette.secondaryRaw }} />
                    <div className="w-[15%]" style={{ backgroundColor: palette.accentRaw }} />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-md border p-1 shrink-0 flex items-center justify-center ${
                          palette.logoPlateMode === "dark"
                            ? "bg-[#0B1220] border-slate-700"
                            : "bg-white border-slate-200"
                        }`}
                      >
                        <img
                          src={brand.logoDataUrl}
                          alt={`Logo PDF ${brand.orgName}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p
                          className="text-[10px] font-bold uppercase tracking-wider truncate"
                          style={{ color: palette.textOnLight }}
                        >
                          {brand.mode === "prefeitura"
                            ? "Dossiê Executivo · Cidade Feliz (90 Dias)"
                            : "Relatório Oficial · NR-1 / PGR Psicossocial"}
                        </p>
                        <p className="text-sm font-bold text-[#0B1220] truncate">{brand.orgName}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 shrink-0">A4 · 3 págs</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-[11px]">
                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                      <p className="font-bold mb-1" style={{ color: palette.textOnLight }}>
                        Diagnóstico Local & Escolas
                      </p>
                      <p className="text-slate-600 leading-relaxed">
                        Cruzamento de fontes oficiais de {brand.city}/{brand.state} + matriz de 40
                        módulos preventivos.
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                      <p className="font-bold mb-1" style={{ color: palette.secondary }}>
                        Identidade Aplicada
                      </p>
                      <p className="text-slate-600 leading-relaxed">
                        Paleta fiel {palette.primaryRaw} / {palette.secondaryRaw} · Contraste APCA
                        Lc {palette.apcaLcPrimary} em cabeçalhos e anexos.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {mirrorTab === "certificado" && (
                <div
                  className="rounded-xl bg-[#FBFAF7] text-[#0B1220] p-6 text-center space-y-3 border-2"
                  style={{ borderColor: palette.primary }}
                >
                  <div
                    className="-mx-6 -mt-6 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: palette.primary,
                      color: palette.primaryInk,
                    }}
                  >
                    Certificado Oficial · {brand.orgName}
                  </div>
                  <img
                    src={brand.logoDataUrl}
                    alt={`Brasão certificado ${brand.orgName}`}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 object-contain mx-auto pt-1"
                  />
                  <p className="text-xs text-slate-500">Certificamos com honra que</p>
                  <p className="text-lg font-bold text-[#0B1220]">
                    Cidadão / Estudante / Colaborador de {brand.city}
                  </p>
                  <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                    Concluiu a formação científica em Bem-Estar & Felicidade promovida por{" "}
                    <strong>{brand.orgName}</strong> em parceria com o Instituto Felicidade para
                    Todos.
                  </p>
                  <div className="pt-3 flex items-center justify-center gap-10 text-[10px] text-slate-500">
                    <span className="border-t border-slate-300 pt-1 px-4">{brand.orgName}</span>
                    <span className="border-t border-slate-300 pt-1 px-4">
                      Instituto Felicidade para Todos
                    </span>
                  </div>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => void handleExportStudioPosterPng()}
                  disabled={exportingPoster}
                  data-testid="export-studio-poster-btn"
                  className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    isDark
                      ? "border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white"
                      : "border-slate-300 bg-white hover:border-slate-500 text-slate-900"
                  }`}
                >
                  {exportingPoster ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <ImageIcon className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>Baixar Capa Cinematográfica 16:9 (PNG)</span>
                </button>

                <button
                  type="button"
                  onClick={() => void onDownloadBrandedPdf()}
                  disabled={downloadingPdf}
                  className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-opacity hover:opacity-90 cursor-pointer"
                  style={{
                    backgroundColor: palette.primary,
                    color: palette.primaryInk,
                  }}
                >
                  {downloadingPdf ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <FileText className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>Exportar PDF Oficial com sua Marca</span>
                </button>
              </div>
            </div>
          </div>

          {/* Estúdio de Mídia In-Page & Diretor de Arte (Anexos + Prompts Hollywood) */}
          <div className={`${panelCardClass} p-5 sm:p-6 space-y-5`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p
                  className={`text-sm font-semibold ${
                    isDark ? "text-white" : "text-slate-950"
                  }`}
                >
                  Estúdio de Mídia & Anexos (Hero Cinematográfico)
                </p>
                <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                  Escolha um cenário 8K pronto, suba uma foto própria da cidade/sede ou gere
                  direção de arte Hollywood sob medida.
                </p>
              </div>
              <div>
                <input
                  ref={heroInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleHeroPhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => heroInputRef.current?.click()}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                    isDark
                      ? "border-white/15 bg-[#070B12] hover:border-white/35 text-slate-200"
                      : "border-slate-200 bg-[#FAF9F6] hover:border-slate-400 text-slate-800"
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Anexar foto própria</span>
                </button>
              </div>
            </div>

            {/* Galeria dos 4 cenários cinematográficos */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {HERO_STUDIO_SCENES.map((scene) => {
                const isSelected = !brand.customHeroDataUrl && brand.heroPresetId === scene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() =>
                      onBrandChange({ heroPresetId: scene.id, customHeroDataUrl: null })
                    }
                    className={`group rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "ring-2 ring-offset-2"
                        : isDark
                          ? "border-white/10 hover:border-white/30"
                          : "border-slate-200 hover:border-slate-400"
                    } ${isDark ? "ring-offset-[#0D1422]" : "ring-offset-white"}`}
                    style={
                      isSelected
                        ? {
                            borderColor: accentColor,
                            boxShadow: `0 0 0 1px ${accentColor}`,
                          }
                        : undefined
                    }
                  >
                    <div className="aspect-video overflow-hidden bg-slate-900">
                      <img
                        src={scene.src}
                        alt={scene.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className={`p-2 ${isDark ? "bg-[#070B12]" : "bg-[#FAF9F6]"}`}>
                      <p
                        className={`text-[11px] font-semibold truncate ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {scene.label}
                      </p>
                      <p
                        className={`text-[10px] truncate ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {scene.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Diretor de Arte IA para criar imagens sob medida */}
            <div
              className={`pt-4 border-t space-y-3 ${
                isDark ? "border-white/10" : "border-slate-200/80"
              }`}
            >
              <div
                className={`flex items-center gap-2 text-xs font-semibold ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                <Sparkles
                  className="w-4 h-4 shrink-0"
                  style={{ color: accentColor }}
                  aria-hidden="true"
                />
                <span>
                  Não tem foto da cidade/empresa? Gere prompts cinematográficos para criar na hora
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={sceneFocus}
                  onChange={(e) => setSceneFocus(e.target.value)}
                  maxLength={180}
                  placeholder="Descreva o marco da sua cidade, escola ou sede empresarial..."
                  className={`${fieldInputClass} flex-1 min-h-[42px] text-xs sm:text-sm`}
                />
                <button
                  type="button"
                  data-testid="generate-art-brief-btn"
                  disabled={generatingArt}
                  onClick={() => void handleGenerateArtBrief()}
                  className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                  style={{
                    backgroundColor: palette.primary,
                    color: palette.primaryInk,
                  }}
                >
                  {generatingArt ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>Gerar Direção Visual (IA)</span>
                </button>
              </div>

              {artError && (
                <p
                  role="alert"
                  className={`text-xs ${isDark ? "text-rose-300" : "text-rose-700"}`}
                >
                  {artError}
                </p>
              )}

              {artBrief && (
                <div
                  data-testid="art-brief-result"
                  className={`rounded-xl border p-4 space-y-3 ${
                    isDark
                      ? "border-white/10 bg-[#070B12]"
                      : "border-slate-200 bg-[#FAF9F6]"
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 pb-2 border-b ${
                      isDark ? "border-white/10" : "border-slate-200"
                    }`}
                  >
                    <div>
                      <p
                        className={`text-xs font-semibold ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {artBrief.suggestedHeadlinePt}
                      </p>
                      <p className={`text-[11px] ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                        {artBrief.suggestedSubheadlinePt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onBrandChange({
                          heroTitle: artBrief.suggestedHeadlinePt,
                          heroSubtitle: artBrief.suggestedSubheadlinePt,
                        })
                      }
                      className={`px-3 py-1.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                        isDark
                          ? "border-white/15 text-white hover:bg-white/10"
                          : "border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
                      }`}
                    >
                      <RefreshCw className="w-3 h-3" aria-hidden="true" />
                      <span>Aplicar texto no Hero</span>
                    </button>
                  </div>

                  <p
                    className={`text-xs leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    <strong className={isDark ? "text-white" : "text-slate-900"}>
                      Iluminação & Estúdio:
                    </strong>{" "}
                    {artBrief.lightingNotesPt}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {[
                      { key: "hero", label: "Prompt Hero 16:9", text: artBrief.heroPromptEn },
                      { key: "bus", label: "Prompt TV Ônibus", text: artBrief.busTvPromptEn },
                      {
                        key: "mural",
                        label: "Prompt Mural Escolar",
                        text: artBrief.schoolMuralPromptEn,
                      },
                    ].map((p) => (
                      <div
                        key={p.key}
                        className={`rounded-lg border p-3 flex flex-col justify-between gap-2 ${
                          isDark
                            ? "border-white/10 bg-white/[0.02]"
                            : "border-slate-200 bg-white"
                        }`}
                      >
                        <div>
                          <p
                            className="text-[11px] font-semibold mb-1"
                            style={{ color: accentColor }}
                          >
                            {p.label}
                          </p>
                          <p
                            className={`text-[11px] line-clamp-4 leading-relaxed ${
                              isDark ? "text-slate-300" : "text-slate-600"
                            }`}
                          >
                            {p.text}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleCopyText(p.key, p.text)}
                          className={`text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                            isDark
                              ? "text-slate-200 hover:text-white"
                              : "text-slate-700 hover:text-slate-950"
                          }`}
                        >
                          {copiedKey === p.key ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-500" aria-hidden="true" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" aria-hidden="true" />
                              <span>Copiar prompt</span>
                            </>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
