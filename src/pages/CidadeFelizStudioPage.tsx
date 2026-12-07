import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  Download,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Loader2,
  MessageSquareHeart,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";
import {
  buildPresetCrestDataUrl,
  CITY_WHITE_LABEL_PRESETS,
  deriveWhiteLabelPalette,
  type CityPreset,
  type WhiteLabelPalette,
} from "@/lib/cidade-studio/brandChameleonEngine";
import {
  resolveHeroScene,
  VALUE_PROP_CARD_IMAGES,
} from "@/lib/cidade-studio/heroScenes";
import {
  downloadWhiteLabelOfficialPdf,
  type LocalDiagnosticPayload,
} from "@/lib/cidade-studio/whiteLabelPdfExporter";
import LuminousInnovationGrid from "@/components/cidade-studio/LuminousInnovationGrid";
import DualKineticTicker from "@/components/cidade-studio/DualKineticTicker";
import KeyQuestionsEvidenceDrawer from "@/components/cidade-studio/KeyQuestionsEvidenceDrawer";
import WhiteLabelStudioPanel, {
  type WhiteLabelBrandState,
} from "@/components/cidade-studio/WhiteLabelStudioPanel";
import LocalDiagnosticSkillPanel from "@/components/cidade-studio/LocalDiagnosticSkillPanel";
import ProponenteInstitutoSection from "@/components/cidade-studio/ProponenteInstitutoSection";

type AudienceFocus = "todos" | "gestor" | "escola" | "empresa";

const NAV_SECTIONS = [
  { id: "fluxo-apps", label: "Fluxo dos Apps" },
  { id: "perguntas-chave", label: "Escolas & Ciência" },
  { id: "estudio-white-label", label: "Estúdio Marca" },
  { id: "diagnostico-local", label: "Diagnóstico Local" },
  { id: "proponente-instituto", label: "Instituto FPT" },
] as const;

function createBrandStateFromPreset(preset: CityPreset): {
  brand: WhiteLabelBrandState;
  palette: WhiteLabelPalette;
} {
  return {
    brand: {
      mode: preset.mode,
      orgName: preset.orgName,
      city: preset.city,
      state: preset.state,
      tagline: preset.tagline,
      heroTitle: preset.heroTitle,
      heroSubtitle: preset.heroSubtitle,
      heroPresetId: preset.heroPresetId,
      crestInitials: preset.crestInitials,
      logoDataUrl: buildPresetCrestDataUrl(
        preset.crestInitials,
        preset.primaryHex,
        preset.accentHex,
      ),
      customHeroDataUrl: null,
    },
    palette: deriveWhiteLabelPalette(
      preset.primaryHex,
      preset.secondaryHex,
      preset.accentHex,
    ),
  };
}

interface SpotlightBentoCardProps {
  className?: string;
  palette: WhiteLabelPalette;
  isDark: boolean;
  highlighted?: boolean;
  dimmed?: boolean;
  children: React.ReactNode;
}

/**
 * Cartão Bento Unicórnio (Benchmark Stripe / Linear / Vercel):
 * Borda hairline refinada, realce radial suave seguindo o ponteiro e paridade Claro/Escuro.
 */
function SpotlightBentoCard({
  className = "",
  palette,
  isDark,
  highlighted = false,
  dimmed = false,
  children,
}: SpotlightBentoCardProps) {
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`group relative rounded-2xl border overflow-hidden transition-all duration-300 ${
        isDark
          ? "border-white/10 bg-[#0D1422]/90 hover:border-white/25"
          : "border-slate-200/90 bg-white hover:border-slate-300 shadow-[0_14px_38px_-24px_rgba(15,23,42,0.16)] hover:shadow-[0_22px_50px_-24px_rgba(15,23,42,0.22)]"
      } ${dimmed ? "opacity-65 hover:opacity-100" : "opacity-100"} ${className}`}
      style={
        highlighted
          ? {
              borderColor: isDark ? palette.primaryBright : palette.primary,
              boxShadow: isDark
                ? `0 0 0 1px ${palette.primaryBright}55`
                : `0 18px 44px -22px ${palette.primary}38, 0 0 0 1px ${palette.primary}44`,
            }
          : undefined
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? (isDark ? 0.9 : 0.45) : 0,
          background: `radial-gradient(420px circle at ${spot.x}px ${spot.y}px, ${palette.glowRgba}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}

export default function CidadeFelizStudioPage() {
  // SEMPRE inicia no Modo Claro Luminoso (conforme especificação Light-First + Sol/Lua)
  const [studioTheme, setStudioTheme] = useState<"light" | "dark">("light");
  const isDark = studioTheme === "dark";

  const initial = useMemo(() => createBrandStateFromPreset(CITY_WHITE_LABEL_PRESETS[0]), []);
  const [brand, setBrand] = useState<WhiteLabelBrandState>(initial.brand);
  const [palette, setPalette] = useState<WhiteLabelPalette>(initial.palette);
  const [activePresetId, setActivePresetId] = useState<string>(CITY_WHITE_LABEL_PRESETS[0].id);
  const [diagnostic, setDiagnostic] = useState<LocalDiagnosticPayload | null>(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  // UX Idea 1: Seletor de foco por perfil sem ocultar o ecossistema
  const [audienceFocus, setAudienceFocus] = useState<AudienceFocus>("todos");

  // UX Idea 3: Barra de progresso de leitura + realce da seção ativa na navegação
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>("fluxo-apps");

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const offset = window.scrollY + 180;
      let current: string = NAV_SECTIONS[0].id;
      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= offset) {
          current = sec.id;
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleBrandChange = (patch: Partial<WhiteLabelBrandState>) => {
    setBrand((prev) => ({ ...prev, ...patch }));
  };

  const handleApplyPreset = (preset: CityPreset) => {
    const next = createBrandStateFromPreset(preset);
    setBrand(next.brand);
    setPalette(next.palette);
    setActivePresetId(preset.id);
    setDiagnostic(null);
  };

  const handleDownloadBrandedPdf = async () => {
    setDownloadingPdf(true);
    try {
      await downloadWhiteLabelOfficialPdf({
        mode: brand.mode,
        orgName: brand.orgName,
        city: brand.city,
        state: brand.state,
        tagline: brand.tagline,
        palette,
        logoDataUrl: brand.logoDataUrl,
        diagnostic,
      });
    } finally {
      setDownloadingPdf(false);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const heroScene = resolveHeroScene(brand.heroPresetId);
  const heroBgSrc = brand.customHeroDataUrl || heroScene.src;
  const heroBgAlt = brand.customHeroDataUrl
    ? `Imagem institucional de ${brand.orgName}`
    : heroScene.alt;
  const cityLabel = brand.city ? `${brand.city}/${brand.state}` : "seu Município";
  const accentColor = isDark ? palette.primaryBright : palette.textOnLight;

  const isCardHighlighted = (cardKey: "escolas" | "familias" | "empresas" | "gestao") => {
    if (audienceFocus === "todos") return false;
    if (audienceFocus === "escola") return cardKey === "escolas";
    if (audienceFocus === "empresa") return cardKey === "empresas";
    return cardKey === "gestao" || cardKey === "familias";
  };

  const isCardDimmed = (cardKey: "escolas" | "familias" | "empresas" | "gestao") => {
    if (audienceFocus === "todos") return false;
    return !isCardHighlighted(cardKey);
  };

  return (
    <div
      data-testid="cidade-feliz-studio-page"
      data-studio-theme={studioTheme}
      className={`min-h-screen overflow-x-clip transition-colors duration-300 ${
        isDark
          ? "bg-[#070B12] text-slate-100 selection:bg-white/20 selection:text-white"
          : "bg-[#FAF9F6] text-slate-900 selection:bg-slate-900/10 selection:text-slate-950"
      }`}
    >
      {/* ================================================================= */}
      {/* TOP BAR (Contrato limpo de 3 zonas + Alternador Sol/Lua)           */}
      {/* ================================================================= */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${
          isDark
            ? "border-white/10 bg-[#070B12]/90"
            : "border-slate-200/90 bg-white/92"
        }`}
      >
        {/* Faixa tricolor ultra-fina com cores 100% fiéis da marca */}
        <div className="h-[3px] flex">
          <div
            className="w-3/5 transition-colors duration-300"
            style={{ backgroundColor: palette.primaryRaw }}
          />
          <div
            className="w-1/4 transition-colors duration-300"
            style={{ backgroundColor: palette.secondaryRaw }}
          />
          <div
            className="w-[15%] transition-colors duration-300"
            style={{ backgroundColor: palette.accentRaw }}
          />
        </div>

        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-6">
          {/* Zona 1: Wordmark institucional em 1 linha com Logo Safe-Plate automático */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 xl:flex-none">
            <div
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg p-1 shrink-0 flex items-center justify-center border overflow-hidden transition-colors ${
                palette.logoPlateMode === "dark"
                  ? "bg-[#0B1220] border-slate-700"
                  : isDark
                    ? "bg-white border-white/20"
                    : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <img
                src={brand.logoDataUrl}
                alt={`Brasão ${brand.orgName}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <span
              className={`text-[13px] sm:text-[15px] font-bold tracking-tight whitespace-nowrap truncate max-w-[165px] sm:max-w-[240px] ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              {brand.orgName}
            </span>
          </div>

          {/* Zona 2: 5 links de navegação concisos em 1 linha com scroll-spy */}
          <nav
            aria-label="Navegação do Estúdio Cidade Feliz"
            className="hidden xl:flex items-center gap-6 text-xs font-medium"
          >
            {NAV_SECTIONS.map((sec) => {
              const isCurrent = activeSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 border-b-2 ${
                    isCurrent
                      ? isDark
                        ? "text-white font-semibold"
                        : "text-slate-950 font-semibold"
                      : isDark
                        ? "text-slate-400 hover:text-white border-transparent"
                        : "text-slate-600 hover:text-slate-950 border-transparent"
                  }`}
                  style={isCurrent ? { borderColor: accentColor } : undefined}
                >
                  {sec.label}
                </button>
              );
            })}
          </nav>

          {/* Zona 3: Alternador Sol/Lua + Ação Primária */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              data-testid="studio-theme-toggle"
              onClick={() => setStudioTheme((t) => (t === "light" ? "dark" : "light"))}
              aria-label={isDark ? "Mudar para modo claro" : "Mudar para modo escuro"}
              aria-pressed={isDark}
              title={isDark ? "Modo Claro" : "Modo Escuro"}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg border inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                isDark
                  ? "border-white/15 bg-white/[0.06] text-amber-300 hover:bg-white/[0.12]"
                  : "border-slate-200 bg-[#FAF9F6] text-slate-700 hover:border-slate-400 hover:text-slate-950"
              }`}
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <Link
              to="/"
              className={`hidden sm:inline-flex text-xs font-medium transition-colors whitespace-nowrap px-2 ${
                isDark ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-950"
              }`}
            >
              Portal
            </Link>

            <button
              type="button"
              onClick={() => void handleDownloadBrandedPdf()}
              disabled={downloadingPdf}
              className="min-h-[38px] sm:min-h-[40px] px-3 sm:px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: palette.primary,
                color: palette.primaryInk,
              }}
            >
              {downloadingPdf ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">Dossiê </span>
              <span>PDF</span>
            </button>
          </div>
        </div>

        {/* Barra ultra-fina de progresso de leitura */}
        <div
          aria-hidden="true"
          className={`h-[2px] w-full ${isDark ? "bg-white/[0.06]" : "bg-slate-200/70"}`}
        >
          <div
            className="h-full transition-[width] duration-150 ease-out"
            style={{
              width: `${scrollProgress}%`,
              backgroundColor: accentColor,
            }}
          />
        </div>
      </header>

      <main>
        {/* ================================================================= */}
        {/* HERO CINEMATOGRÁFICO LIGHT-FIRST COM MALHA TECNOLÓGICA PULSANTE    */}
        {/* ================================================================= */}
        <section
          id="hero"
          data-testid="wl-cinematic-hero"
          className={`relative overflow-hidden transition-colors duration-300 ${
            isDark ? "bg-[#070B12]" : "bg-[#FAF9F6]"
          }`}
        >
          {/* Malha tecnológica pulsante sutil no fundo */}
          <LuminousInnovationGrid palette={palette} isDark={isDark} variant="hero" />

          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Coluna Esquerda: Identidade da Cidade, Proposta & CTAs */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                {/* Brasão + Eyebrow editorial limpo com Logo Safe-Plate automático */}
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-xl p-1.5 shrink-0 flex items-center justify-center border overflow-hidden transition-colors ${
                      palette.logoPlateMode === "dark"
                        ? "bg-[#0B1220] border-slate-700 shadow-md"
                        : isDark
                          ? "bg-white border-white/20 shadow-lg"
                          : "bg-white border-slate-200 shadow-sm"
                    }`}
                  >
                    <img
                      src={brand.logoDataUrl}
                      alt={`Logomarca oficial de ${brand.orgName}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p
                      className="text-xs font-semibold tracking-wide transition-colors duration-300"
                      style={{ color: accentColor }}
                    >
                      {brand.mode === "prefeitura"
                        ? `Cidade Feliz · Modelo White-Label para Prefeituras · ${cityLabel}`
                        : `Empresa Saudável · Modelo White-Label NR-1 & PGR · ${cityLabel}`}
                    </p>
                    <p
                      className={`text-xs truncate ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {brand.tagline}
                    </p>
                  </div>
                </div>

                <h1
                  data-testid="wl-hero-title"
                  className={`text-3xl sm:text-5xl lg:text-[50px] font-extrabold tracking-tight leading-[1.08] [text-wrap:balance] ${
                    isDark ? "text-white" : "text-slate-950"
                  }`}
                >
                  {brand.heroTitle}
                </h1>

                <p
                  className={`text-base sm:text-lg leading-relaxed max-w-2xl ${
                    isDark ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {brand.heroSubtitle}
                </p>

                {/* CTAs do Hero (1 Primário + 1 Secundário limpo) */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection("estudio-white-label")}
                    className="min-h-[48px] px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-opacity hover:opacity-90 whitespace-nowrap cursor-pointer"
                    style={{
                      backgroundColor: palette.primary,
                      color: palette.primaryInk,
                    }}
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Personalizar com sua Logomarca</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection("diagnostico-local")}
                    className={`min-h-[48px] px-5 py-3 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                      isDark
                        ? "border-white/20 bg-white/[0.06] hover:bg-white/[0.12] text-white"
                        : "border-slate-300 bg-white hover:border-slate-500 text-slate-900 shadow-sm"
                    }`}
                  >
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>Rodar Diagnóstico Local (IA)</span>
                  </button>
                </div>

                {/* Barra de Teste Instantâneo (4 Cidades & Empresa NR-1) */}
                <div
                  className={`pt-5 border-t ${
                    isDark ? "border-white/15" : "border-slate-200/90"
                  }`}
                >
                  <p
                    className={`text-[11px] font-medium mb-2.5 ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Teste a adaptação instantânea de cores, brasão e cenário (ou suba sua própria
                    logomarca abaixo):
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {CITY_WHITE_LABEL_PRESETS.map((preset) => {
                      const isActive = activePresetId === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          data-testid={`hero-preset-${preset.id}`}
                          onClick={() => handleApplyPreset(preset)}
                          className={`min-h-[38px] px-3.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                            isActive
                              ? isDark
                                ? "bg-white text-[#070B12] border-white"
                                : "bg-slate-950 text-white border-slate-950 shadow-sm"
                              : isDark
                                ? "bg-[#0B1220]/80 border-white/15 text-slate-200 hover:border-white/40"
                                : "bg-white border-slate-200 text-slate-700 hover:border-slate-400 hover:text-slate-950"
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: preset.primaryHex }}
                          />
                          <span>
                            {preset.mode === "empresa"
                              ? "Empresa NR-1 (Joinville)"
                              : `${preset.city}/${preset.state}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Coluna Direita: Frame Cinematográfico 8K da Cidade/Empresa com Scrim de Estúdio */}
              <div className="lg:col-span-5 flex">
                <div
                  className={`relative w-full min-h-[320px] lg:min-h-[460px] rounded-3xl overflow-hidden border ${
                    isDark
                      ? "border-white/15 bg-[#0D1422]"
                      : "border-slate-200/90 bg-slate-900 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.28)]"
                  }`}
                >
                  <img
                    src={heroBgSrc}
                    alt={heroBgAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {/* Scrim editorial calibrado na base para contraste AAA sobre fotos claras */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(7,11,18,0.03) 0%, rgba(7,11,18,0.14) 44%, rgba(7,11,18,0.78) 68%, rgba(7,11,18,0.96) 100%)",
                    }}
                  />

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 space-y-2 text-white">
                    <div className="flex items-center justify-between gap-3 text-[11px] font-semibold text-slate-200">
                      <span>{brand.orgName}</span>
                      <span className="font-mono">{cityLabel}</span>
                    </div>
                    <p className="text-sm font-semibold leading-snug text-white drop-shadow-xs">
                      Portal White-Label com identidade visual, diagnósticos científicos de
                      bem-estar social e PDFs prontos para apresentação.
                    </p>
                    <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-slate-200">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: palette.primaryBright }}
                      />
                      <span>Paleta ativa {palette.primary}</span>
                      <span aria-hidden="true">·</span>
                      <span>WCAG {palette.wcagLevel}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* MINI FAIXA DUPLA CONTÍNUA LENTA (CUSTOS VS. BENEFÍCIOS)            */}
        {/* ================================================================= */}
        <DualKineticTicker palette={palette} isDark={isDark} />

        {/* ================================================================= */}
        {/* 01. PROPOSTA DE VALOR: 4 CARDS CINEMATOGRÁFICOS HOLLYWOOD          */}
        {/* ================================================================= */}
        <section
          id="fluxo-apps"
          data-testid="neuro-routing-bento"
          className={`relative scroll-mt-20 overflow-hidden border-b transition-colors duration-300 ${
            isDark
              ? "border-white/10 bg-[#080D17]"
              : "border-slate-200/80 bg-[#F8FAFC]"
          }`}
        >
          {/* Malha tecnológica pulsante sutil no fundo da faixa */}
          <LuminousInnovationGrid palette={palette} isDark={isDark} variant="section" />

          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-3xl">
                <p
                  className="text-xs font-semibold tracking-wide mb-2.5 transition-colors duration-300"
                  style={{ color: accentColor }}
                >
                  01. Arquitetura de Neuroaprendizagem · Orientação Direta por Público
                </p>
                <h2
                  className={`text-2xl sm:text-4xl font-bold tracking-tight [text-wrap:balance] ${
                    isDark ? "text-white" : "text-slate-950"
                  }`}
                >
                  Um único portal com a marca de {brand.city || "sua cidade"}, guiando cada pessoa
                  ao app certo
                </h2>
                <p
                  className={`mt-3 text-sm sm:text-base leading-relaxed ${
                    isDark ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  Sem menus confusos: cada público entra, compreende em segundos por que a
                  ferramenta existe e inicia micro-práticas de 3 a 10 minutos com certificação e
                  evidência real.
                </p>
              </div>

              {/* UX Idea 1: Seletor de Foco por Perfil (Regra dos 5 Segundos) */}
              <div
                role="group"
                aria-label="Destacar solução para seu perfil"
                className={`inline-flex flex-wrap rounded-xl border p-1 gap-1 self-start lg:self-auto ${
                  isDark
                    ? "border-white/12 bg-[#0D1422]"
                    : "border-slate-200 bg-white shadow-sm"
                }`}
              >
                {(
                  [
                    { id: "todos", label: "Todos" },
                    { id: "gestor", label: "Prefeitura" },
                    { id: "escola", label: "Escolas" },
                    { id: "empresa", label: "Empresa NR-1" },
                  ] as const
                ).map((item) => {
                  const active = audienceFocus === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-testid={`focus-filter-${item.id}`}
                      onClick={() => setAudienceFocus(item.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? ""
                          : isDark
                            ? "text-slate-400 hover:text-white"
                            : "text-slate-600 hover:text-slate-950"
                      }`}
                      style={
                        active
                          ? { backgroundColor: palette.primary, color: palette.primaryInk }
                          : undefined
                      }
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grade Bento Assimétrica 2x2 com 4 Fotografias Hiper-Realistas de Estúdio Hollywood */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* CARD 1: Escolas, Estudantes & Professores */}
              <SpotlightBentoCard
                palette={palette}
                isDark={isDark}
                highlighted={isCardHighlighted("escolas")}
                dimmed={isCardDimmed("escolas")}
                className="lg:col-span-7"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                  <img
                    src={VALUE_PROP_CARD_IMAGES.escolas.src}
                    alt={VALUE_PROP_CARD_IMAGES.escolas.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>

                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-5">
                  <div className="space-y-3">
                    <div
                      className={`flex flex-wrap items-center justify-between gap-2 text-xs ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-2 font-semibold ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        <GraduationCap
                          className="w-4 h-4"
                          style={{ color: accentColor }}
                          aria-hidden="true"
                        />
                        <span>Escolas, Estudantes & Professores</span>
                      </span>
                      <span className="font-mono">5 Módulos Yale + Estúdio IA</span>
                    </div>

                    <h3
                      className={`text-xl sm:text-2xl font-bold leading-snug [text-wrap:balance] ${
                        isDark ? "text-white" : "text-slate-950"
                      }`}
                    >
                      Ciência do Bem-Estar para Jovens + Estúdio Educador IA (15 Slides em 1 min)
                    </h3>

                    <p
                      className={`text-sm leading-relaxed ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      Combate ansiedade escolar, comparação tóxica em redes sociais e sobrecarga
                      docente. Professores geram apresentações estilo NotebookLM, podcasts e planos
                      de 50 min alinhados à BNCC diretamente na página.
                    </p>
                  </div>

                  <div
                    className={`flex flex-wrap items-center gap-3 pt-4 border-t ${
                      isDark ? "border-white/10" : "border-slate-200/80"
                    }`}
                  >
                    <Link
                      to="/ciencia-do-bem-estar"
                      className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-opacity hover:opacity-90 whitespace-nowrap"
                      style={{
                        backgroundColor: palette.primary,
                        color: palette.primaryInk,
                      }}
                    >
                      <span>Abrir Ciência do Bem-Estar</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>

                    <Link
                      to="/estudio-educador-ia"
                      className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                        isDark
                          ? "border-white/15 text-slate-200 hover:border-white/35 hover:text-white"
                          : "border-slate-200 bg-[#FAF9F6] text-slate-800 hover:border-slate-400"
                      }`}
                    >
                      <span>Conhecer Estúdio Educador IA</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </SpotlightBentoCard>

              {/* CARD 2: Cidadãos & Famílias (Zero jargão PERMA na vitrine) */}
              <SpotlightBentoCard
                palette={palette}
                isDark={isDark}
                highlighted={isCardHighlighted("familias")}
                dimmed={isCardDimmed("familias")}
                className="lg:col-span-5"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <img
                    src={VALUE_PROP_CARD_IMAGES.familias.src}
                    alt={VALUE_PROP_CARD_IMAGES.familias.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>

                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-5">
                  <div className="space-y-3">
                    <div
                      className={`flex flex-wrap items-center justify-between gap-2 text-xs ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-2 font-semibold ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        <HeartHandshake
                          className="w-4 h-4"
                          style={{ color: accentColor }}
                          aria-hidden="true"
                        />
                        <span>Cidadãos & Famílias</span>
                      </span>
                      <span className="font-mono">35 Módulos + 9 Labs</span>
                    </div>

                    <h3
                      className={`text-xl font-bold leading-snug [text-wrap:balance] ${
                        isDark ? "text-white" : "text-slate-950"
                      }`}
                    >
                      Formação Ciência da Felicidade (7 Eixos) & Diagnóstico Científico de Bem-Estar
                      Social
                    </h3>

                    <p
                      className={`text-sm leading-relaxed ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      O cidadão responde ao diagnóstico científico de bem-estar em 2 minutos,
                      descobre o seu perfil na cidade, na família e na escola, e acessa cursos
                      gratuitos com certificado e premiações cívicas.
                    </p>
                  </div>

                  <div
                    className={`flex flex-wrap items-center gap-3 pt-4 border-t ${
                      isDark ? "border-white/10" : "border-slate-200/80"
                    }`}
                  >
                    <Link
                      to="/ciencia-da-felicidade"
                      className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-opacity hover:opacity-90 whitespace-nowrap"
                      style={{
                        backgroundColor: palette.primary,
                        color: palette.primaryInk,
                      }}
                    >
                      <span>Explorar 7 Eixos</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>

                    <Link
                      to="/sociedade-feliz"
                      className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                        isDark
                          ? "border-white/15 text-slate-200 hover:border-white/35 hover:text-white"
                          : "border-slate-200 bg-[#FAF9F6] text-slate-800 hover:border-slate-400"
                      }`}
                    >
                      <span>Fazer Diagnóstico Social</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </SpotlightBentoCard>

              {/* CARD 3: Empresas Locais & RH (NR-1) */}
              <SpotlightBentoCard
                palette={palette}
                isDark={isDark}
                highlighted={isCardHighlighted("empresas")}
                dimmed={isCardDimmed("empresas")}
                className="lg:col-span-6"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                  <img
                    src={VALUE_PROP_CARD_IMAGES.empresas.src}
                    alt={VALUE_PROP_CARD_IMAGES.empresas.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>

                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-5">
                  <div className="space-y-3">
                    <div
                      className={`flex flex-wrap items-center justify-between gap-2 text-xs ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-2 font-semibold ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        <Building2
                          className="w-4 h-4"
                          style={{ color: accentColor }}
                          aria-hidden="true"
                        />
                        <span>Empresas Locais & RH (NR-1)</span>
                      </span>
                      <span className="font-mono">Portaria MTE 1.419/2024</span>
                    </div>

                    <h3
                      className={`text-xl font-bold leading-snug [text-wrap:balance] ${
                        isDark ? "text-white" : "text-slate-950"
                      }`}
                    >
                      NR-1 Psicossocial & PGR com a Identidade Visual da Empresa
                    </h3>

                    <p
                      className={`text-sm leading-relaxed ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      Diagnóstico científico de bem-estar no trabalho (anonimizado por setor),
                      matriz de riscos psicossociais e plano de ação PGR em PDF personalizado —
                      estendendo os cursos gratuitos às famílias dos colaboradores.
                    </p>
                  </div>

                  <div
                    className={`pt-4 border-t ${
                      isDark ? "border-white/10" : "border-slate-200/80"
                    }`}
                  >
                    <Link
                      to="/playbook-nr1"
                      className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-opacity hover:opacity-90 whitespace-nowrap"
                      style={{
                        backgroundColor: palette.primary,
                        color: palette.primaryInk,
                      }}
                    >
                      <span>Abrir Plataforma NR-1 da Felicidade</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </SpotlightBentoCard>

              {/* CARD 4: Gestão Pública, AlegrIA 24h & Campanhas */}
              <SpotlightBentoCard
                palette={palette}
                isDark={isDark}
                highlighted={isCardHighlighted("gestao")}
                dimmed={isCardDimmed("gestao")}
                className="lg:col-span-6"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                  <img
                    src={VALUE_PROP_CARD_IMAGES.gestao.src}
                    alt={VALUE_PROP_CARD_IMAGES.gestao.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>

                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-5">
                  <div className="space-y-3">
                    <div
                      className={`flex flex-wrap items-center justify-between gap-2 text-xs ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-2 font-semibold ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        <MessageSquareHeart
                          className="w-4 h-4"
                          style={{ color: accentColor }}
                          aria-hidden="true"
                        />
                        <span>Gestão Pública, AlegrIA 24h & Campanhas</span>
                      </span>
                      <span className="font-mono">PAA v4.0 · CVV 188</span>
                    </div>

                    <h3
                      className={`text-xl font-bold leading-snug [text-wrap:balance] ${
                        isDark ? "text-white" : "text-slate-950"
                      }`}
                    >
                      Mentora AlegrIA 24h + Divulgação Gratuita (TV Ônibus, UBS & Parceiros)
                    </h3>

                    <p
                      className={`text-sm leading-relaxed ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      Apoio contínuo para dúvidas pedagógicas e de implantação, somado ao protocolo
                      ético de acolhimento (CVV 188) e kits visuais prontos para TV de ônibus e
                      redes públicas.
                    </p>
                  </div>

                  <div
                    className={`flex flex-wrap items-center gap-3 pt-4 border-t ${
                      isDark ? "border-white/10" : "border-slate-200/80"
                    }`}
                  >
                    <Link
                      to="/alegria"
                      className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-opacity hover:opacity-90 whitespace-nowrap"
                      style={{
                        backgroundColor: palette.primary,
                        color: palette.primaryInk,
                      }}
                    >
                      <span>Conversar com a AlegrIA</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => scrollToSection("diagnostico-local")}
                      className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                        isDark
                          ? "border-white/15 text-slate-200 hover:border-white/35 hover:text-white"
                          : "border-slate-200 bg-[#FAF9F6] text-slate-800 hover:border-slate-400"
                      }`}
                    >
                      <Landmark className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Gerar Dossiê do Município</span>
                    </button>
                  </div>
                </div>
              </SpotlightBentoCard>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 02. ABAS DE PERGUNTAS-CHAVE (ESCOLAS, NEUROAPRENDIZAGEM & ROI)     */}
        {/* ================================================================= */}
        <KeyQuestionsEvidenceDrawer
          palette={palette}
          isDark={isDark}
          cityLabel={cityLabel}
          diagnostic={diagnostic}
        />

        {/* ================================================================= */}
        {/* 03. ESTÚDIO WHITE-LABEL CAMALEÃO + MÍDIA IN-PAGE + NUVEM GOOGLE    */}
        {/* ================================================================= */}
        <div
          className={`border-y transition-colors duration-300 ${
            isDark
              ? "border-white/10 bg-[#080D17]"
              : "border-slate-200/80 bg-[#F8FAFC]"
          }`}
        >
          <WhiteLabelStudioPanel
            brand={brand}
            palette={palette}
            isDark={isDark}
            diagnosticSummary={diagnostic?.executiveSummary ?? ""}
            onBrandChange={handleBrandChange}
            onPaletteChange={setPalette}
            onApplyPreset={handleApplyPreset}
            onDownloadBrandedPdf={handleDownloadBrandedPdf}
            downloadingPdf={downloadingPdf}
          />
        </div>

        {/* ================================================================= */}
        {/* 04. DIAGNÓSTICO CIENTÍFICO TERRITORIAL LOCAL (IA + FONTES)         */}
        {/* ================================================================= */}
        <LocalDiagnosticSkillPanel
          mode={brand.mode}
          orgName={brand.orgName}
          city={brand.city}
          state={brand.state}
          palette={palette}
          isDark={isDark}
          diagnostic={diagnostic}
          onDiagnosticReady={setDiagnostic}
          onDownloadBrandedPdf={handleDownloadBrandedPdf}
          downloadingPdf={downloadingPdf}
        />

        {/* ================================================================= */}
        {/* 05. CAMADA INSTITUCIONAL DO PROPONENTE (INSTITUTO FPT)             */}
        {/* ================================================================= */}
        <ProponenteInstitutoSection palette={palette} isDark={isDark} />
      </main>

      {/* Quiet Institutional Footer */}
      <footer
        className={`border-t transition-colors duration-300 ${
          isDark
            ? "border-white/10 bg-[#05080F] text-slate-400"
            : "border-slate-200 bg-white text-slate-600"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
          <p className="leading-relaxed max-w-2xl">
            Instituto Felicidade para Todos · Estúdio White-Label Cidade Feliz & NR-1. Plataforma
            educacional e preventiva (PAA v4.0 · LGPD Art. 14) — não substitui atendimento médico
            ou psicológico. Em caso de crise emocional, ligue{" "}
            <strong className={isDark ? "text-slate-200" : "text-slate-900"}>188 (CVV)</strong>.
          </p>
          <div className="flex flex-wrap items-center gap-5 font-medium shrink-0">
            <Link
              to="/"
              className={isDark ? "hover:text-white transition-colors" : "hover:text-slate-950 transition-colors"}
            >
              Portal Principal
            </Link>
            <Link
              to="/brasilia"
              className={isDark ? "hover:text-white transition-colors" : "hover:text-slate-950 transition-colors"}
            >
              Portal Brasília-DF
            </Link>
            <Link
              to="/sociedade-feliz"
              className={isDark ? "hover:text-white transition-colors" : "hover:text-slate-950 transition-colors"}
            >
              Cidade Feliz
            </Link>
            <Link
              to="/playbook-nr1"
              className={isDark ? "hover:text-white transition-colors" : "hover:text-slate-950 transition-colors"}
            >
              NR-1 / PGR
            </Link>
            <Link
              to="/estudio-educador-ia"
              className={isDark ? "hover:text-white transition-colors" : "hover:text-slate-950 transition-colors"}
            >
              Estúdio Educador IA
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
