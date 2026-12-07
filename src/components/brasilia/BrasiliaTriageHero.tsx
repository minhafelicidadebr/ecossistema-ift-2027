import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Building2,
  Compass,
  GraduationCap,
  HeartHandshake,
  Home,
  Landmark,
  MapPin,
  Search,
  Sparkles,
  Stethoscope,
  Sun,
  Moon,
  Users,
} from "lucide-react";
import heroBrasiliaImg from "@/assets/images/hero_brasilia_golden_1796165457123.jpg";
import {
  BRASILIA_RAS,
  BRASILIA_SECTORS,
  filterRasByQuery,
  getRaById,
  getSectorById,
  validateBrasiliaLeadInput,
  type BrasiliaSectorId,
  type CitizenAgeTrack,
} from "@/lib/brasilia/brasiliaData";
import { submitBrasiliaLead } from "@/lib/brasilia/brasiliaLeadService";

interface BrasiliaTriageHeroProps {
  selectedSectorId: BrasiliaSectorId;
  selectedAgeTrack: CitizenAgeTrack;
  selectedRaId: string;
  onSelectSector: (sectorId: BrasiliaSectorId) => void;
  onSelectAgeTrack: (track: CitizenAgeTrack) => void;
  onSelectRa: (raId: string) => void;
  onCompleteTriage: (meta: {
    visitorName?: string;
    leadRegistered: boolean;
  }) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const SECTOR_ICONS: Record<BrasiliaSectorId, typeof Home> = {
  cidadao: Home,
  educacao: GraduationCap,
  empresas: Building2,
  saude: Stethoscope,
  governo: Landmark,
  "sociedade-civil": HeartHandshake,
};

export default function BrasiliaTriageHero({
  selectedSectorId,
  selectedAgeTrack,
  selectedRaId,
  onSelectSector,
  onSelectAgeTrack,
  onSelectRa,
  onCompleteTriage,
  isDark,
  onToggleTheme,
}: BrasiliaTriageHeroProps) {
  const [raSearch, setRaSearch] = useState("");
  const [showOptionalContact, setShowOptionalContact] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [organization, setOrganization] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const filteredRas = useMemo(() => filterRasByQuery(raSearch), [raSearch]);
  const activeSector = useMemo(() => getSectorById(selectedSectorId), [selectedSectorId]);
  const activeRa = useMemo(() => getRaById(selectedRaId), [selectedRaId]);
  const isCitizen = selectedSectorId === "cidadao";

  const activePersonaPreviewLabel = isCitizen
    ? selectedAgeTrack === "jovem"
      ? "Cidadão · Jovem / Estudante (12–19)"
      : "Cidadão · Adulto / Família / 60+"
    : activeSector.shortLabel;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!showOptionalContact) {
      onCompleteTriage({ leadRegistered: false });
      return;
    }

    const validation = validateBrasiliaLeadInput({
      name,
      email,
      whatsapp,
      organization,
      sectorId: selectedSectorId,
      raId: selectedRaId,
      interestType: "triagem",
    });

    if (!validation.valid) {
      setFormError(validation.error || "Verifique os campos preenchidos.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitBrasiliaLead({
        name,
        email,
        whatsapp,
        organization,
        sectorId: selectedSectorId,
        raId: selectedRaId,
        interestType: "triagem",
      });

      if (!result.ok) {
        setFormError(result.error || "Não foi possível registrar seus dados agora.");
        return;
      }

      onCompleteTriage({ visitorName: name.trim(), leadRegistered: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      data-testid="brasilia-triage-hero"
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between bg-[#08121E]"
    >
      {/* Full-bleed cinematographic Brasília-DF background spanning 100% of the section */}
      {!heroImgFailed ? (
        <img
          src={heroBrasiliaImg}
          alt="Vista panorâmica ao entardecer dourado de Brasília-DF com arquitetura modernista, espelhos d'água, ipês floridos e famílias caminhando"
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

      {/* Calibrated multi-stop architectural scrim guaranteeing WCAG AAA legibility over golden sky & bright stone */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,13,24,0.74) 0%, rgba(6,13,24,0.52) 34%, rgba(6,13,24,0.72) 68%, rgba(6,13,24,0.92) 100%)",
        }}
      />

      {/* Minimal top strip inside Stage 1 */}
      <header className="relative z-10 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-3 flex items-center justify-between gap-4">
        <span className="text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
          Cidade Feliz · Brasília-DF
        </span>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            data-testid="brasilia-theme-toggle"
            aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
            className="min-h-[40px] min-w-[40px] px-3 rounded-xl border border-white/25 bg-black/30 text-white hover:bg-black/45 transition-colors inline-flex items-center justify-center gap-1.5 text-xs font-semibold cursor-pointer backdrop-blur-md"
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-amber-300" aria-hidden="true" />
                <span className="hidden sm:inline">Claro</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-sky-200" aria-hidden="true" />
                <span className="hidden sm:inline">Escuro</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onCompleteTriage({ leadRegistered: false })}
            data-testid="triage-skip-top-btn"
            className="min-h-[40px] px-3.5 rounded-xl border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors text-xs font-semibold whitespace-nowrap cursor-pointer backdrop-blur-md"
          >
            Explorar portal direto
          </button>
        </div>
      </header>

      {/* Main Centered Editorial Narrative + Quick 15-Second Triage Console */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 my-auto">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-normal">
            Portal Oficial · Instituto Felicidade para Todos · Brasília-DF (35 Regiões Administrativas)
          </p>
          <h1 className="mt-3 text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-tight [text-wrap:balance]">
            {isCitizen
              ? "Uma jornada gratuita de ciência da felicidade sob medida para o seu momento."
              : "Brasília-DF Mais Feliz começa pela sua realidade e Região Administrativa."}
          </h1>
          <p className="mt-4 text-sm sm:text-lg text-slate-100/95 leading-relaxed max-w-2xl">
            {isCitizen
              ? "Escolha seu perfil em segundos. O portal prepara seu diagnóstico gratuito de bem-estar, suas 24 forças pessoais, o curso certo para sua idade e o pulso de bem-estar da sua região no DF."
              : activeSector.summary}
          </p>
        </div>

        {/* High-Contrast Light-First Interactive Triage Surface floating over full-bleed Brasília panorama */}
        <form
          onSubmit={handleSubmit}
          className={`mt-7 rounded-2xl border p-5 sm:p-7 transition-colors ${
            isDark
              ? "bg-[#0B1220]/95 border-white/15 text-slate-100 shadow-2xl"
              : "bg-white/95 border-white/80 text-slate-900 shadow-[0_24px_64px_-24px_rgba(4,12,24,0.65)]"
          } backdrop-blur-md`}
        >
          {/* Step 1: 6 Societal Sectors */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <span
                className={`text-xs font-semibold ${
                  isDark ? "text-amber-300" : "text-sky-800"
                }`}
              >
                Passo 1 · Como você quer viver o Portal Brasília-DF hoje?
              </span>
              <span className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                7 experiências sob medida · Só o que faz sentido para você
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Escolha o setor da sociedade"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5"
            >
              {BRASILIA_SECTORS.map((sector) => {
                const Icon = SECTOR_ICONS[sector.id];
                const isSelected = sector.id === selectedSectorId;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    data-testid={`triage-sector-${sector.id}`}
                    onClick={() => onSelectSector(sector.id)}
                    className={`min-h-[58px] text-left rounded-xl border px-3.5 py-3 transition-all cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? isDark
                          ? "border-amber-400 bg-amber-400/15 text-white"
                          : "border-sky-700 bg-sky-50 text-slate-950 shadow-xs"
                        : isDark
                          ? "border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/30"
                          : "border-slate-200 bg-white text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isSelected
                          ? isDark
                            ? "text-amber-300"
                            : "text-sky-700"
                          : isDark
                            ? "text-slate-400"
                            : "text-slate-500"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block text-sm font-bold leading-snug">
                        {sector.shortLabel}
                      </span>
                      <span
                        className={`block text-[11px] leading-snug mt-0.5 line-clamp-1 ${
                          isDark ? "text-slate-400" : "text-slate-600"
                        }`}
                      >
                        {sector.audienceTag}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Conditional Citizen Age-Track Selector (1-click, zero friction) */}
          {isCitizen && (
            <div
              className={`mt-4 pt-4 border-t ${
                isDark ? "border-white/10" : "border-slate-200"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                <span
                  className={`text-xs font-semibold ${
                    isDark ? "text-amber-300" : "text-sky-800"
                  }`}
                >
                  Qual é o seu momento de vida? (Para indicar o curso certo para você)
                </span>
                <span className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  Ancorado em psicologia positiva e ciência das emoções
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label="Escolha sua faixa etária ou momento de vida"
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedAgeTrack === "jovem"}
                  data-testid="triage-age-jovem"
                  onClick={() => onSelectAgeTrack("jovem")}
                  className={`min-h-[54px] text-left rounded-xl border px-4 py-3 transition-all cursor-pointer flex items-start gap-3 ${
                    selectedAgeTrack === "jovem"
                      ? isDark
                        ? "border-amber-400 bg-amber-400/15 text-white"
                        : "border-sky-700 bg-sky-50 text-slate-950 shadow-xs"
                      : isDark
                        ? "border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/30"
                        : "border-slate-200 bg-white text-slate-800 hover:border-slate-400"
                  }`}
                >
                  <Sparkles
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      selectedAgeTrack === "jovem"
                        ? isDark
                          ? "text-amber-300"
                          : "text-sky-700"
                        : isDark
                          ? "text-slate-400"
                          : "text-slate-500"
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-sm font-bold leading-snug">
                      Jovem / Estudante (12 a 19 anos)
                    </span>
                    <span
                      className={`block text-[11px] leading-snug mt-0.5 ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      Curso Ciência do Bem-Estar para Jovens (5 módulos · Yale) + 24 Forças Pessoais
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedAgeTrack === "adulto"}
                  data-testid="triage-age-adulto"
                  onClick={() => onSelectAgeTrack("adulto")}
                  className={`min-h-[54px] text-left rounded-xl border px-4 py-3 transition-all cursor-pointer flex items-start gap-3 ${
                    selectedAgeTrack === "adulto"
                      ? isDark
                        ? "border-amber-400 bg-amber-400/15 text-white"
                        : "border-sky-700 bg-sky-50 text-slate-950 shadow-xs"
                      : isDark
                        ? "border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/30"
                        : "border-slate-200 bg-white text-slate-800 hover:border-slate-400"
                  }`}
                >
                  <Users
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      selectedAgeTrack === "adulto"
                        ? isDark
                          ? "text-amber-300"
                          : "text-sky-700"
                        : isDark
                          ? "text-slate-400"
                          : "text-slate-500"
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-sm font-bold leading-snug">
                      Adulto, Família ou 60+
                    </span>
                    <span
                      className={`block text-[11px] leading-snug mt-0.5 ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      Módulo 1 · Introdução à Ciência da Felicidade + Diagnóstico + 24 Forças Pessoais
                    </span>
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Searchable 35 RAs of Brasília-DF */}
          <div
            className={`mt-5 pt-5 border-t grid grid-cols-1 lg:grid-cols-12 gap-4 items-end ${
              isDark ? "border-white/10" : "border-slate-200"
            }`}
          >
            <div className="lg:col-span-5">
              <label
                htmlFor="triage-ra-search"
                className={`block text-xs font-semibold mb-1.5 ${
                  isDark ? "text-amber-300" : "text-sky-800"
                }`}
              >
                {isCitizen
                  ? "Passo 2 · Onde você mora no DF (para avisos locais e parques da região)"
                  : "Passo 2 · Busque ou selecione sua Região Administrativa (35 RAs)"}
              </label>
              <div className="relative">
                <Search
                  className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                  aria-hidden="true"
                />
                <input
                  id="triage-ra-search"
                  data-testid="triage-ra-search"
                  type="text"
                  value={raSearch}
                  onChange={(e) => {
                    const val = e.target.value;
                    setRaSearch(val);
                    const matches = filterRasByQuery(val);
                    if (matches.length === 1) {
                      onSelectRa(matches[0].id);
                    }
                  }}
                  placeholder="Filtrar RA (ex: Águas Claras, Ceilândia, Plano Piloto...)"
                  className={`w-full min-h-[44px] pl-9 pr-3 py-2 rounded-xl border text-sm transition-colors ${
                    isDark
                      ? "bg-[#070C16] border-white/15 text-white placeholder:text-slate-500"
                      : "bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-500"
                  }`}
                />
              </div>
            </div>

            <div className="lg:col-span-4">
              <label
                htmlFor="triage-ra-select"
                className={`block text-xs font-medium mb-1.5 ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                RA selecionada ({filteredRas.length} de {BRASILIA_RAS.length})
              </label>
              <div className="relative">
                <MapPin
                  className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
                    isDark ? "text-amber-300" : "text-sky-700"
                  }`}
                  aria-hidden="true"
                />
                <select
                  id="triage-ra-select"
                  data-testid="triage-ra-select"
                  value={selectedRaId}
                  onChange={(e) => onSelectRa(e.target.value)}
                  className={`w-full min-h-[44px] pl-9 pr-3 py-2 rounded-xl border text-sm font-semibold cursor-pointer ${
                    isDark
                      ? "bg-[#070C16] border-white/15 text-white"
                      : "bg-white border-slate-300 text-slate-900"
                  }`}
                >
                  {filteredRas.length > 0 ? (
                    filteredRas.map((ra) => (
                      <option key={ra.id} value={ra.id}>
                        {ra.romanCode} — {ra.name} ({ra.macroRegion})
                      </option>
                    ))
                  ) : (
                    BRASILIA_RAS.map((ra) => (
                      <option key={ra.id} value={ra.id}>
                        {ra.romanCode} — {ra.name} ({ra.macroRegion})
                      </option>
                    ))
                  )}
                </select>
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-2">
              <button
                type="submit"
                disabled={isSubmitting}
                data-testid="triage-enter-btn"
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
              >
                <span>{isSubmitting ? "Preparando..." : "Acessar minha jornada"}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Optional low-friction lead toggle */}
          <div
            className={`mt-4 pt-4 border-t flex flex-wrap items-center justify-between gap-3 text-xs ${
              isDark ? "border-white/10 text-slate-300" : "border-slate-200/80 text-slate-600"
            }`}
          >
            <div className="flex items-center gap-2">
              <Compass
                className={`w-4 h-4 shrink-0 ${isDark ? "text-amber-300" : "text-sky-700"}`}
                aria-hidden="true"
              />
              <span>
                Prévia ativa:{" "}
                <strong className={isDark ? "text-white" : "text-slate-900"}>
                  {activePersonaPreviewLabel}
                </strong>{" "}
                ·{" "}
                <strong className={isDark ? "text-white" : "text-slate-900"}>
                  {activeRa.name} ({activeRa.romanCode})
                </strong>
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowOptionalContact((v) => !v);
                setFormError(null);
              }}
              data-testid="triage-toggle-lead-btn"
              aria-expanded={showOptionalContact}
              className={`font-semibold underline underline-offset-4 cursor-pointer ${
                isDark ? "text-amber-300 hover:text-amber-200" : "text-sky-800 hover:text-sky-950"
              }`}
            >
              {showOptionalContact
                ? "Ocultar cadastro e explorar sem preencher"
                : "Opcional: receber meu roteiro de 30/60/90 dias no e-mail"}
            </button>
          </div>

          {showOptionalContact && (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label
                  htmlFor="triage-lead-name"
                  className={`block text-xs font-medium mb-1 ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  Nome completo *
                </label>
                <input
                  id="triage-lead-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className={`w-full min-h-[42px] px-3 py-2 rounded-xl border text-sm ${
                    isDark
                      ? "bg-[#070C16] border-white/15 text-white"
                      : "bg-slate-50 border-slate-300 text-slate-900"
                  }`}
                />
              </div>

              <div>
                <label
                  htmlFor="triage-lead-email"
                  className={`block text-xs font-medium mb-1 ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  E-mail *
                </label>
                <input
                  id="triage-lead-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@exemplo.com"
                  className={`w-full min-h-[42px] px-3 py-2 rounded-xl border text-sm ${
                    isDark
                      ? "bg-[#070C16] border-white/15 text-white"
                      : "bg-slate-50 border-slate-300 text-slate-900"
                  }`}
                />
              </div>

              <div>
                <label
                  htmlFor="triage-lead-org"
                  className={`block text-xs font-medium mb-1 ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  {isCitizen
                    ? "Bairro ou condomínio (opcional)"
                    : "Escola, empresa ou órgão (opcional)"}
                </label>
                <input
                  id="triage-lead-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder={isCitizen ? `Ex: Quadra em ${activeRa.name}` : "Ex: CEM 01 / Empresa DF"}
                  className={`w-full min-h-[42px] px-3 py-2 rounded-xl border text-sm ${
                    isDark
                      ? "bg-[#070C16] border-white/15 text-white"
                      : "bg-slate-50 border-slate-300 text-slate-900"
                  }`}
                />
              </div>

              <div>
                <label
                  htmlFor="triage-lead-whatsapp"
                  className={`block text-xs font-medium mb-1 ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  WhatsApp (opcional)
                </label>
                <input
                  id="triage-lead-whatsapp"
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="(61) 99999-0000"
                  className={`w-full min-h-[42px] px-3 py-2 rounded-xl border text-sm ${
                    isDark
                      ? "bg-[#070C16] border-white/15 text-white"
                      : "bg-slate-50 border-slate-300 text-slate-900"
                  }`}
                />
              </div>
            </div>
          )}

          {formError && (
            <p
              role="alert"
              className="mt-3 text-xs font-semibold text-rose-600 dark:text-rose-400"
            >
              {formError}
            </p>
          )}
        </form>
      </div>

      {/* Quiet bottom institutional anchor */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-200/85">
        <span>
          Instituto Felicidade para Todos · 110.000+ pessoas pesquisadas · 219+ municípios · 700+
          organizações
        </span>
        <span>Base científica PAA v4.0 · LGPD · Impact HUB Brasília</span>
      </div>
    </section>
  );
}
