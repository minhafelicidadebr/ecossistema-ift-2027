import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Lightbulb,
  MapPin,
  Moon,
  SlidersHorizontal,
  Sun,
} from "lucide-react";
import heroBrasiliaImg from "@/assets/images/hero_brasilia_golden_1796165457123.jpg";
import BrasiliaTriageHero from "@/components/brasilia/BrasiliaTriageHero";
import BrasiliaAppShowcaseSection from "@/components/brasilia/BrasiliaAppShowcaseSection";
import BrasiliaFptMethodSection from "@/components/brasilia/BrasiliaFptMethodSection";
import BrasiliaObservatorySection from "@/components/brasilia/BrasiliaObservatorySection";
import BrasiliaNeuromarketingStudio from "@/components/brasilia/BrasiliaNeuromarketingStudio";
import BrasiliaSolutionsMarketplaceSection from "@/components/brasilia/BrasiliaSolutionsMarketplaceSection";
import ProponenteInstitutoSection from "@/components/cidade-studio/ProponenteInstitutoSection";
import {
  BRASILIA_RAS,
  BRASILIA_SECTORS,
  getRaById,
  getSectorById,
  type BrasiliaSectorId,
  type CitizenAgeTrack,
} from "@/lib/brasilia/brasiliaData";
import {
  getPersonaKnowledgeBlueprint,
  parseCitizenAgeTrack,
} from "@/lib/brasilia/brasiliaKnowledgeEngine";
import {
  buildSectorNeuromarketingNarrative,
  type CustomNarrativeOverride,
} from "@/lib/brasilia/neuromarketingCopySkill";
import { deriveWhiteLabelPalette } from "@/lib/cidade-studio/brandChameleonEngine";

export default function BrasiliaCidadeFelizPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialSector = getSectorById(searchParams.get("setor")).id;
  const initialAgeTrack = parseCitizenAgeTrack(searchParams.get("faixa"));
  const initialRa = getRaById(searchParams.get("ra")).id;
  const shouldAutostart =
    searchParams.get("autostart") === "1" ||
    Boolean(searchParams.get("setor") && searchParams.get("ra"));

  const [stage, setStage] = useState<"triage" | "portal">(
    shouldAutostart ? "portal" : "triage",
  );
  const [selectedSectorId, setSelectedSectorId] = useState<BrasiliaSectorId>(initialSector);
  const [selectedAgeTrack, setSelectedAgeTrack] = useState<CitizenAgeTrack>(initialAgeTrack);
  const [selectedRaId, setSelectedRaId] = useState<string>(initialRa);
  const [isDark, setIsDark] = useState<boolean>(false); // Always Light-First
  const [visitorName, setVisitorName] = useState<string | undefined>(undefined);
  const [customOverride, setCustomOverride] = useState<CustomNarrativeOverride | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const activeSector = useMemo(() => getSectorById(selectedSectorId), [selectedSectorId]);
  const activeRa = useMemo(() => getRaById(selectedRaId), [selectedRaId]);

  const blueprint = useMemo(
    () => getPersonaKnowledgeBlueprint(selectedSectorId, selectedAgeTrack, selectedRaId),
    [selectedSectorId, selectedAgeTrack, selectedRaId],
  );

  const narrative = useMemo(
    () => buildSectorNeuromarketingNarrative(selectedSectorId, selectedRaId, selectedAgeTrack),
    [selectedSectorId, selectedRaId, selectedAgeTrack],
  );

  // Paleta auditada Camaleão 2.0 (OKLab/APCA) para a seção Proponente Instituto FPT
  const proponentePalette = useMemo(
    () => deriveWhiteLabelPalette(activeSector.accentHex, "#0B3D91", "#F59E0B"),
    [activeSector.accentHex],
  );

  const syncUrlParams = (
    nextSector: BrasiliaSectorId,
    nextTrack: CitizenAgeTrack,
    nextRa: string,
    nextStage: "triage" | "portal",
  ) => {
    const next = new URLSearchParams(searchParams);
    next.set("setor", nextSector);
    if (nextSector === "cidadao") {
      next.set("faixa", nextTrack);
    } else {
      next.delete("faixa");
    }
    next.set("ra", nextRa);
    if (nextStage === "portal") {
      next.set("autostart", "1");
    } else {
      next.delete("autostart");
    }
    setSearchParams(next, { replace: true });
  };

  const handleSectorChange = (sectorId: BrasiliaSectorId) => {
    setSelectedSectorId(sectorId);
    setCustomOverride(null);
    if (stage === "portal") {
      syncUrlParams(sectorId, selectedAgeTrack, selectedRaId, "portal");
    }
  };

  const handleAgeTrackChange = (track: CitizenAgeTrack) => {
    setSelectedAgeTrack(track);
    setCustomOverride(null);
    if (stage === "portal") {
      syncUrlParams(selectedSectorId, track, selectedRaId, "portal");
    }
  };

  const handleRaChange = (raId: string) => {
    setSelectedRaId(raId);
    setCustomOverride(null);
    if (stage === "portal") {
      syncUrlParams(selectedSectorId, selectedAgeTrack, raId, "portal");
    }
  };

  const handleCompleteTriage = (meta: { visitorName?: string; leadRegistered: boolean }) => {
    if (meta.visitorName) setVisitorName(meta.visitorName);
    setStage("portal");
    syncUrlParams(selectedSectorId, selectedAgeTrack, selectedRaId, "portal");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const displayHeadline = customOverride?.heroHeadline || narrative.heroHeadline;
  const displaySubheadline = customOverride?.heroSubheadline || narrative.heroSubheadline;
  const displayCostHook = customOverride?.costOfInactionHook || narrative.costOfInactionHook;
  const displayPrimaryCta = customOverride?.primaryCtaLabel || narrative.primaryCtaLabel;

  if (stage === "triage") {
    return (
      <main className={isDark ? "dark bg-[#070B12] text-white" : "bg-white text-slate-900"}>
        <BrasiliaTriageHero
          selectedSectorId={selectedSectorId}
          selectedAgeTrack={selectedAgeTrack}
          selectedRaId={selectedRaId}
          onSelectSector={handleSectorChange}
          onSelectAgeTrack={handleAgeTrackChange}
          onSelectRa={handleRaChange}
          onCompleteTriage={handleCompleteTriage}
          isDark={isDark}
          onToggleTheme={() => setIsDark((v) => !v)}
        />
      </main>
    );
  }

  return (
    <div
      data-testid="brasilia-portal-root"
      data-sector={selectedSectorId}
      data-persona={blueprint.personaKey}
      data-ra={selectedRaId}
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? "dark bg-[#070C16] text-slate-100" : "bg-white text-slate-900"
      }`}
    >
      {/* Strict 3-Zone Top Bar Contract */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
          isDark
            ? "bg-[#070C16]/90 border-white/10"
            : "bg-white/95 border-slate-200/90"
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Clean single-line brand wordmark */}
          <Link
            to="/brasilia"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            Cidade Feliz · Brasília-DF
          </Link>

          {/* Zone 2: 5 concise single-line nav links (Adaptive Section 02 label per persona) */}
          <nav
            aria-label="Navegação do Portal Brasília-DF"
            className={`hidden md:flex items-center gap-6 text-sm font-medium ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            <a
              href="#metodo-fpt"
              className="hover:text-sky-700 dark:hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              {blueprint.isCitizen ? "Passos" : "Método"}
            </a>
            <a
              href="#observatorio-df"
              className="hover:text-sky-700 dark:hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              {blueprint.section2Copy.navLabel}
            </a>
            <a
              href="#banco-solucoes"
              className="hover:text-sky-700 dark:hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              {blueprint.isCitizen ? "Guias" : "Soluções"}
            </a>
            <a
              href="#marketplace-df"
              className="hover:text-sky-700 dark:hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              {blueprint.isCitizen ? "Atividades DF" : "Marketplace"}
            </a>
            <a
              href="#proponente-instituto"
              className="hover:text-sky-700 dark:hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              Instituto
            </a>
          </nav>

          {/* Zone 3: Theme switch + 1 Primary Action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsDark((v) => !v)}
              data-testid="brasilia-theme-toggle"
              aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
              className={`min-h-[40px] min-w-[40px] rounded-xl border inline-flex items-center justify-center transition-colors cursor-pointer ${
                isDark
                  ? "border-white/15 bg-white/5 text-amber-300 hover:bg-white/10"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {blueprint.isCitizen ? (
              <Link
                to={narrative.primaryCtaRoute}
                className="min-h-[40px] px-3.5 sm:px-4 py-2 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <span className="sm:hidden">Começar</span>
                <span className="hidden sm:inline">Começar Gratuitamente</span>
              </Link>
            ) : (
              <a
                href="#adesao-parceiros"
                className="min-h-[40px] px-3.5 sm:px-4 py-2 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <span className="sm:hidden">Aderir</span>
                <span className="hidden sm:inline">Aderir em Brasília-DF</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <main>
        {/* Full-Bleed Personalized Brasília-DF Hero Band */}
        <section
          data-testid="brasilia-personalized-hero"
          className="relative w-full overflow-hidden bg-[#08121E]"
        >
          {!heroImgFailed ? (
            <img
              src={heroBrasiliaImg}
              alt="Brasília-DF ao pôr do sol dourado com monumentos modernistas e famílias caminhando"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="absolute inset-0 h-full w-full object-cover object-center brasilia-ken-burns"
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#0B2545] via-[#134074] to-[#08121E]"
            />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,13,24,0.74) 0%, rgba(6,13,24,0.64) 45%, rgba(6,13,24,0.90) 100%)",
            }}
          />

          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-14 sm:pb-18">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-semibold text-amber-300">
                {visitorName ? `Olá, ${visitorName} · ` : ""}
                {narrative.heroKicker}
              </p>

              <h1
                data-testid="personalized-hero-headline"
                className="mt-3 text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-tight [text-wrap:balance]"
              >
                {displayHeadline}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-100/95 leading-relaxed max-w-2xl">
                {displaySubheadline}
              </p>

              {/* Ethical Loss-Aversion Micro-Hook */}
              <p className="mt-4 text-xs sm:text-sm text-amber-100/95 leading-relaxed max-w-2xl">
                <strong>Por que agir hoje:</strong> {displayCostHook}
              </p>

              {/* Single Dominant Primary CTA + Clean Secondary Action */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                {narrative.primaryCtaRoute.startsWith("#") ? (
                  <a
                    href={narrative.primaryCtaRoute}
                    data-testid="hero-primary-cta"
                    className="min-h-[48px] px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span>{displayPrimaryCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    to={narrative.primaryCtaRoute}
                    data-testid="hero-primary-cta"
                    className="min-h-[48px] px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span>{displayPrimaryCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}

                {narrative.secondaryCtaRoute.startsWith("#") ? (
                  <a
                    href={narrative.secondaryCtaRoute}
                    data-testid="hero-secondary-cta"
                    className="min-h-[48px] px-5 py-3 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap backdrop-blur-md"
                  >
                    <span>{narrative.secondaryCtaLabel}</span>
                  </a>
                ) : (
                  <Link
                    to={narrative.secondaryCtaRoute}
                    data-testid="hero-secondary-cta"
                    className="min-h-[48px] px-5 py-3 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap backdrop-blur-md"
                  >
                    <span>{narrative.secondaryCtaLabel}</span>
                  </Link>
                )}
              </div>

              {/* Empathetic Neurolearning Self-Conversion Rationale below Hero CTA */}
              <div
                data-testid="hero-empathic-cue"
                className="mt-6 rounded-2xl border border-white/15 bg-black/35 backdrop-blur-md p-4 max-w-2xl flex items-start gap-3"
              >
                <Lightbulb className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1 text-xs leading-relaxed text-slate-100/95">
                  <p>{blueprint.heroEmpathicCue.whyItMatters}</p>
                  <p className="text-emerald-300 font-medium">
                    {blueprint.heroEmpathicCue.effortCue} · {blueprint.heroEmpathicCue.immediateGain}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-200/85">
                {narrative.trustStripMicroProof}
              </p>
            </div>
          </div>
        </section>

        {/* Workspace Toolbar Below Hero: 1-Click Persona, Age-Track & RA Switcher + Value Equation Strip */}
        <section
          aria-label="Personalização ativa e Equação de Valor"
          className={`border-b transition-colors ${
            isDark
              ? "border-white/10 bg-[#0D1526]"
              : "border-slate-200/90 bg-[#F8FAFC]"
          }`}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
            {/* Active Context Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-200/80 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <SlidersHorizontal
                  className={`w-3.5 h-3.5 shrink-0 ${isDark ? "text-amber-300" : "text-sky-700"}`}
                  aria-hidden="true"
                />
                <span className={isDark ? "text-slate-300" : "text-slate-600"}>
                  Perfil:
                </span>
                <strong className={isDark ? "text-white" : "text-slate-950"}>
                  {blueprint.personaShortLabel}
                </strong>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {activeRa.name} ({activeRa.romanCode})
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* 1-click Youth vs Adult switcher when in Citizen mode */}
                {selectedSectorId === "cidadao" && (
                  <div
                    role="group"
                    aria-label="Alternar faixa etária do cidadão"
                    className={`inline-flex items-center p-0.5 rounded-lg border ${
                      isDark
                        ? "bg-[#070C16] border-white/15"
                        : "bg-white border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      data-testid="portal-age-jovem-btn"
                      onClick={() => handleAgeTrackChange("jovem")}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        selectedAgeTrack === "jovem"
                          ? isDark
                            ? "bg-amber-400 text-slate-950"
                            : "bg-sky-700 text-white"
                          : isDark
                            ? "text-slate-300 hover:text-white"
                            : "text-slate-600 hover:text-slate-950"
                      }`}
                    >
                      Jovem (12–19)
                    </button>
                    <button
                      type="button"
                      data-testid="portal-age-adulto-btn"
                      onClick={() => handleAgeTrackChange("adulto")}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        selectedAgeTrack === "adulto"
                          ? isDark
                            ? "bg-amber-400 text-slate-950"
                            : "bg-sky-700 text-white"
                          : isDark
                            ? "text-slate-300 hover:text-white"
                            : "text-slate-600 hover:text-slate-950"
                      }`}
                    >
                      Adulto / Família
                    </button>
                  </div>
                )}

                <label className="sr-only" htmlFor="portal-sector-switcher">
                  Trocar setor da sociedade
                </label>
                <select
                  id="portal-sector-switcher"
                  data-testid="portal-sector-switcher"
                  value={selectedSectorId}
                  onChange={(e) => handleSectorChange(e.target.value as BrasiliaSectorId)}
                  className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                    isDark
                      ? "bg-[#070C16] border-white/15 text-white"
                      : "bg-white border-slate-300 text-slate-900"
                  }`}
                >
                  {BRASILIA_SECTORS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {blueprint.isCitizen && s.id === "empresas"
                        ? "Empresas & Trabalho"
                        : s.shortLabel}
                    </option>
                  ))}
                </select>

                <label className="sr-only" htmlFor="portal-ra-switcher">
                  Trocar Região Administrativa
                </label>
                <select
                  id="portal-ra-switcher"
                  data-testid="portal-ra-switcher"
                  value={selectedRaId}
                  onChange={(e) => handleRaChange(e.target.value)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                    isDark
                      ? "bg-[#070C16] border-white/15 text-white"
                      : "bg-white border-slate-300 text-slate-900"
                  }`}
                >
                  {BRASILIA_RAS.map((ra) => (
                    <option key={ra.id} value={ra.id}>
                      {ra.romanCode} — {ra.name}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => {
                    setStage("triage");
                    syncUrlParams(selectedSectorId, selectedAgeTrack, selectedRaId, "triage");
                  }}
                  data-testid="reopen-triage-btn"
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer whitespace-nowrap ${
                    isDark
                      ? "border-white/15 text-slate-200 hover:bg-white/5"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  Voltar à triagem
                </button>
              </div>
            </div>

            {/* 4-Column Value Equation Strip with 3px Brand Bottom Accent */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {narrative.valueEquation.map((item, idx) => {
                const accentLine =
                  idx % 4 === 0
                    ? "border-b-[#0284C7]"
                    : idx % 4 === 1
                      ? "border-b-[#F59E0B]"
                      : idx % 4 === 2
                        ? "border-b-[#059669]"
                        : "border-b-[#0EA5E9]";
                return (
                  <div
                    key={item.label}
                    className={`rounded-2xl border border-b-[3px] ${accentLine} p-4 shadow-sm ${
                      isDark
                        ? "border-white/10 bg-[#080E1A]"
                        : "border-slate-200/90 bg-white"
                    }`}
                  >
                    <p
                      className={`text-xs font-medium ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {item.label}
                    </p>
                    <p
                      className={`mt-1 text-base font-bold ${
                        isDark ? "text-white" : "text-slate-950"
                      }`}
                    >
                      {item.value}
                    </p>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Vitrine Especial dos Apps do Ecossistema (Entrada Pedagógica + Cinema Studio Photo) */}
        <BrasiliaAppShowcaseSection
          sectorId={selectedSectorId}
          ageTrack={selectedAgeTrack}
          blueprint={blueprint}
          isDark={isDark}
        />

        {/* 01. FPT 4-Stage Method (Mensurar, Educar, Transformar, Evoluir) + 30/60/90 Guide */}
        <BrasiliaFptMethodSection
          sectorId={selectedSectorId}
          ageTrack={selectedAgeTrack}
          raId={selectedRaId}
          blueprint={blueprint}
          narrative={narrative}
          isDark={isDark}
        />

        {/* 02. Adaptive Section: Personal Positive-Psychology Journey + RA Pulse (Citizens) OR Scoped Observatory/Norms (Organizations) */}
        <BrasiliaObservatorySection
          sectorId={selectedSectorId}
          raId={selectedRaId}
          onSelectRa={handleRaChange}
          blueprint={blueprint}
          narrative={narrative}
          isDark={isDark}
        />

        {/* Neurolearning 3 Questions + Pre-Emptive Objection Busters + Adaptive AI Invitation/Copy Studio */}
        <BrasiliaNeuromarketingStudio
          sectorId={selectedSectorId}
          ageTrack={selectedAgeTrack}
          raId={selectedRaId}
          blueprint={blueprint}
          narrative={narrative}
          activeOverride={customOverride}
          onApplyOverride={setCustomOverride}
          isDark={isDark}
        />

        {/* 03. Pre-Filtered Solution Bank + 04. Pre-Filtered Marketplace de Brasília-DF */}
        <BrasiliaSolutionsMarketplaceSection
          sectorId={selectedSectorId}
          raId={selectedRaId}
          blueprint={blueprint}
          narrative={narrative}
          isDark={isDark}
        />

        {/* 05. Proponente Oficial — Instituto Felicidade para Todos */}
        <ProponenteInstitutoSection palette={proponentePalette} isDark={isDark} />
      </main>

      {/* Quiet Institutional Footer (Zero Jargon Leakage for Citizens) */}
      <footer
        className={`border-t py-8 transition-colors ${
          isDark
            ? "border-white/10 bg-[#060A12] text-slate-400"
            : "border-slate-200 bg-white text-slate-600"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div>
            <p className={`font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
              Portal Oficial Cidade Feliz · Brasília-DF
            </p>
            <p className="mt-0.5">
              Iniciativa do Instituto Felicidade para Todos · Escopo educativo baseado em ciência
              (PAA v4.0 · LGPD). Em crise emocional, ligue CVV 188 ou SAMU 192.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-medium">
            {blueprint.isCitizen ? (
              <>
                <Link to="/ciencia-da-felicidade/curso" className="hover:underline">
                  Plano &amp; Pesquisa
                </Link>
                <Link to="/strengths" className="hover:underline">
                  24 Forças Pessoais
                </Link>
                <Link
                  to={
                    selectedAgeTrack === "jovem"
                      ? "/ciencia-do-bem-estar"
                      : "/ciencia-da-felicidade/curso"
                  }
                  className="hover:underline"
                >
                  {selectedAgeTrack === "jovem" ? "Curso para Jovens" : "Módulo 1 · Introdução"}
                </Link>
                <Link to="/" className="hover:underline">
                  Portal Principal
                </Link>
              </>
            ) : (
              <>
                <Link to="/cidade-feliz-studio" className="hover:underline">
                  Portal com a Sua Marca
                </Link>
                <Link to="/playbook-nr1" className="hover:underline">
                  Hub NR-1
                </Link>
                <Link to="/escolas" className="hover:underline">
                  Escolas
                </Link>
                <Link to="/" className="hover:underline">
                  Portal Principal
                </Link>
              </>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
