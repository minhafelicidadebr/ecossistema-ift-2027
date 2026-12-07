import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Search,
} from "lucide-react";
import wellnessParkImg from "@/assets/images/brasilia_wellness_marketplace_1796165461304.jpg";
import mktVitalosImg from "@/assets/images/mkt_vitalos_workplace_1796079705779.jpg";
import mktFibGovImg from "@/assets/images/mkt_fib_governanca_1796079706932.jpg";
import mktFibtTeamImg from "@/assets/images/studio_empresas_equipes_1795302730035.jpg";
import mktEscolaImg from "@/assets/images/mkt_escola_feliz_1796079707962.jpg";
import mktJovensImg from "@/assets/images/youth_academy_hub_hero_1795871011172.jpg";
import mktForcasImg from "@/assets/images/studio_teste_felicidade_1795302729164.jpg";
import mktGameImg from "@/assets/images/mkt_game_escolas_1796079709274.jpg";
import mktFormacaoImg from "@/assets/images/curso_hero_florescimento_cinema_1795466698934.jpg";
import mktMarcaImg from "@/assets/images/mkt_portal_sua_marca_1796079710558.jpg";
import mktSaudeImg from "@/assets/images/nr1_connection_cinema_1795449045392.jpg";
import {
  filterMarketplaceOfferings,
  filterSolutionBank,
  getRaById,
  validateBrasiliaLeadInput,
  type BrasiliaSectorId,
  type MarketplaceCategory,
  type SolutionBankCategory,
} from "@/lib/brasilia/brasiliaData";
import type { PersonaKnowledgeBlueprint } from "@/lib/brasilia/brasiliaKnowledgeEngine";
import { submitBrasiliaLead } from "@/lib/brasilia/brasiliaLeadService";
import type { SectorNeuromarketingNarrative } from "@/lib/brasilia/neuromarketingCopySkill";

interface BrasiliaSolutionsMarketplaceSectionProps {
  sectorId: BrasiliaSectorId;
  raId: string;
  blueprint: PersonaKnowledgeBlueprint;
  narrative: SectorNeuromarketingNarrative;
  isDark: boolean;
}

const ALL_SOLUTION_TABS: readonly { id: SolutionBankCategory; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "diagnostico", label: "Autoconhecimento & Diagnóstico" },
  { id: "educacao-bncc", label: "Educação & BNCC" },
  { id: "trabalho-nr1", label: "Trabalho & NR-1" },
  { id: "governanca-iso", label: "Governança & ISO" },
  { id: "tendencias-globais", label: "Tendências & Bem-Estar" },
];

const ALL_MARKETPLACE_TABS: readonly { id: MarketplaceCategory; label: string }[] = [
  { id: "todos", label: "Todas as soluções" },
  { id: "bem-estar-individual", label: "Bem-Estar Pessoal" },
  { id: "gamificacao-ods", label: "Game & Convivência" },
  { id: "formacao-escolas", label: "Escolas & BNCC" },
  { id: "diagnostico-consultoria", label: "Diagnóstico & FIB" },
  { id: "nr1-vitalos", label: "NR-1 & VitalOS™" },
];

const MARKETPLACE_CARD_IMAGES: Record<string, { src: string; alt: string }> = {
  "mkt-vitalos-nr1": {
    src: mktVitalosImg,
    alt: "Equipe corporativa em ambiente saudável e iluminado utilizando a plataforma VitalOS NR-1 em Brasília-DF",
  },
  "mkt-fib-cidades-consultoria": {
    src: mktFibGovImg,
    alt: "Gestores públicos analisando indicadores territoriais dos 9 Domínios FIB das Regiões Administrativas do DF",
  },
  "mkt-fibt-fibia": {
    src: mktFibtTeamImg,
    alt: "Lideranças e equipes dialogando em oficina de felicidade e vitalidade no trabalho FIB-T",
  },
  "mkt-escolas-yale-bncc": {
    src: mktEscolaImg,
    alt: "Professores e estudantes engajados em atividade socioemocional alinhada à BNCC em escola do DF",
  },
  "mkt-jovens-yale-livre": {
    src: mktJovensImg,
    alt: "Jovens e estudantes explorando a trilha de Ciência do Bem-Estar para Jovens",
  },
  "mkt-24-forcas-pessoais": {
    src: mktForcasImg,
    alt: "Pessoa refletindo com serenidade sobre o mapa das suas 24 forças pessoais de caráter",
  },
  "mkt-game-felicidade": {
    src: mktGameImg,
    alt: "Turma escolar e educadores em dinâmica colaborativa do Game da Felicidade no Distrito Federal",
  },
  "mkt-formacao-7-eixos": {
    src: mktFormacaoImg,
    alt: "Formação em Ciência da Felicidade com foco nos 7 pilares de florescimento humano",
  },
  "mkt-white-label-studio": {
    src: mktMarcaImg,
    alt: "Portal com a Sua Marca exibindo identidade visual personalizada de instituição em tela widescreen",
  },
  "mkt-circulos-parque": {
    src: wellnessParkImg,
    alt: "Moradores participando de círculo presencial de bem-estar e biofilia no Parque da Cidade em Brasília-DF",
  },
  "mkt-facilitadores-saude": {
    src: mktSaudeImg,
    alt: "Profissionais de saúde e lideranças em roda de segurança psicológica e prevenção ao burnout",
  },
};

const BRAND_BOTTOM_ACCENTS = [
  "border-b-[#0284C7]",
  "border-b-[#F59E0B]",
  "border-b-[#059669]",
] as const;

export default function BrasiliaSolutionsMarketplaceSection({
  sectorId,
  raId,
  blueprint,
  narrative,
  isDark,
}: BrasiliaSolutionsMarketplaceSectionProps) {
  // KM-Engine 2.0: Pre-filtered strictly to active persona by default (opt-in to see other sectors)
  const [solCategory, setSolCategory] = useState<SolutionBankCategory>("todos");
  const [solQuery, setSolQuery] = useState("");
  const [showOtherSectorSolutions, setShowOtherSectorSolutions] = useState(false);

  const [mktCategory, setMktCategory] = useState<MarketplaceCategory>("todos");
  const [mktQuery, setMktQuery] = useState("");
  const [showOtherSectorMarketplace, setShowOtherSectorMarketplace] = useState(false);
  const [parkImgFailed, setParkImgFailed] = useState(false);
  const [failedOfferImages, setFailedOfferImages] = useState<Record<string, boolean>>({});

  // Partner / Citizen adhesion form
  const [partnerName, setPartnerName] = useState("");
  const [partnerEmail, setPartnerEmail] = useState("");
  const [partnerOrg, setPartnerOrg] = useState("");
  const [partnerWhatsapp, setPartnerWhatsapp] = useState("");
  const [interestType, setInterestType] = useState<
    "adesao-institucional" | "parceiro-marketplace" | "guia-90-dias"
  >(blueprint.isCitizen ? "guia-90-dias" : "adesao-institucional");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccessId, setSubmitSuccessId] = useState<string | null>(null);

  const ra = getRaById(raId);

  // Reset category filters & opt-ins whenever persona switches so there is never an empty view or jargon leak
  useEffect(() => {
    setSolCategory("todos");
    setMktCategory("todos");
    setShowOtherSectorSolutions(false);
    setShowOtherSectorMarketplace(false);
    setInterestType(blueprint.isCitizen ? "guia-90-dias" : "adesao-institucional");
  }, [sectorId, blueprint.isCitizen]);

  const personaSolutionsBase = useMemo(
    () =>
      filterSolutionBank({
        category: "todos",
        searchQuery: "",
        sectorFilter: showOtherSectorSolutions ? "todos" : sectorId,
      }),
    [showOtherSectorSolutions, sectorId],
  );

  const visibleSolutionTabs = useMemo(() => {
    if (showOtherSectorSolutions) return ALL_SOLUTION_TABS;
    const presentCategories = new Set(personaSolutionsBase.map((item) => item.category));
    return ALL_SOLUTION_TABS.filter(
      (tab) => tab.id === "todos" || presentCategories.has(tab.id),
    );
  }, [showOtherSectorSolutions, personaSolutionsBase]);

  const filteredSolutions = useMemo(
    () =>
      filterSolutionBank({
        category: solCategory,
        searchQuery: solQuery,
        sectorFilter: showOtherSectorSolutions ? "todos" : sectorId,
      }),
    [solCategory, solQuery, showOtherSectorSolutions, sectorId],
  );

  const personaMarketplaceBase = useMemo(
    () =>
      filterMarketplaceOfferings({
        category: "todos",
        sectorFilter: showOtherSectorMarketplace ? "todos" : sectorId,
      }),
    [showOtherSectorMarketplace, sectorId],
  );

  const visibleMarketplaceTabs = useMemo(() => {
    if (showOtherSectorMarketplace) return ALL_MARKETPLACE_TABS;
    const presentCategories = new Set(personaMarketplaceBase.map((item) => item.category));
    return ALL_MARKETPLACE_TABS.filter(
      (tab) => tab.id === "todos" || presentCategories.has(tab.id),
    );
  }, [showOtherSectorMarketplace, personaMarketplaceBase]);

  const filteredOfferings = useMemo(
    () =>
      filterMarketplaceOfferings({
        category: mktCategory,
        sectorFilter: showOtherSectorMarketplace ? "todos" : sectorId,
        searchQuery: mktQuery,
      }),
    [mktCategory, mktQuery, showOtherSectorMarketplace, sectorId],
  );

  const handlePartnerSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccessId(null);

    const check = validateBrasiliaLeadInput({
      name: partnerName,
      email: partnerEmail,
      organization: partnerOrg,
      whatsapp: partnerWhatsapp,
      sectorId,
      raId,
      interestType,
    });
    if (!check.valid) {
      setSubmitError(check.error || "Verifique os campos obrigatórios.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitBrasiliaLead({
        name: partnerName,
        email: partnerEmail,
        organization: partnerOrg,
        whatsapp: partnerWhatsapp,
        sectorId,
        raId,
        interestType,
      });
      if (!res.ok) {
        setSubmitError(res.error || "Não foi possível enviar sua solicitação agora.");
        return;
      }
      setSubmitSuccessId(res.leadId || "registrado");
      setPartnerName("");
      setPartnerEmail("");
      setPartnerOrg("");
      setPartnerWhatsapp("");
    } finally {
      setSubmitting(false);
    }
  };

  const interestOptions = blueprint.isCitizen
    ? ([
        { id: "guia-90-dias", label: "Receber meu roteiro 30/60/90" },
        { id: "adesao-institucional", label: `Avisos de encontros em ${ra.name}` },
        { id: "parceiro-marketplace", label: "Quero ser facilitador / voluntário" },
      ] as const)
    : ([
        { id: "adesao-institucional", label: "Aderir pela minha instituição" },
        { id: "guia-90-dias", label: "Receber Guia 30/60/90" },
        { id: "parceiro-marketplace", label: "Ser parceiro no Marketplace" },
      ] as const);

  return (
    <>
      {/* SECTION 03: BANCO DE SOLUÇÕES, CONTEÚDOS & TENDÊNCIAS (Pre-Filtered to Active Persona) */}
      <section
        id="banco-solucoes"
        data-testid="brasilia-solutions-section"
        className={`scroll-mt-20 border-t transition-colors duration-300 ${
          isDark
            ? "border-white/10 bg-[#070C16] text-slate-100"
            : "border-slate-200/90 bg-[#F8FAFC] text-slate-900"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p
                className={`text-xs font-semibold ${
                  isDark ? "text-amber-300" : "text-sky-800"
                }`}
              >
                03. {narrative.solutionBankBridge.eyebrow}
              </p>
              <h2
                className={`mt-2 text-2xl sm:text-4xl font-bold tracking-tight [text-wrap:balance] ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                {narrative.solutionBankBridge.headline}
              </h2>
              <p
                className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {narrative.solutionBankBridge.subcopy}
              </p>
            </div>

            <div className="w-full lg:w-80">
              <label htmlFor="solutions-search" className="sr-only">
                Buscar no Banco de Soluções e Tendências
              </label>
              <div className="relative">
                <Search
                  className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                  aria-hidden="true"
                />
                <input
                  id="solutions-search"
                  data-testid="solutions-search-input"
                  type="text"
                  value={solQuery}
                  onChange={(e) => setSolQuery(e.target.value)}
                  placeholder={
                    blueprint.isCitizen
                      ? "Buscar por emoções, 24 forças, respiração, parques..."
                      : "Buscar por tema, estudo ou protocolo..."
                  }
                  className={`w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl border text-sm ${
                    isDark
                      ? "bg-[#0D1526] border-white/15 text-white placeholder:text-slate-500"
                      : "bg-white border-slate-300 text-slate-900 placeholder:text-slate-400"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Filtrar Banco de Soluções por categoria"
              className={`flex flex-wrap items-center gap-1 p-1 rounded-xl border ${
                isDark
                  ? "bg-[#0D1526] border-white/10"
                  : "bg-white border-slate-200"
              }`}
            >
              {visibleSolutionTabs.map((tab) => {
                const active = solCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    data-testid={`solution-tab-${tab.id}`}
                    onClick={() => setSolCategory(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? isDark
                          ? "bg-amber-400 text-slate-950"
                          : "bg-slate-900 text-white"
                        : isDark
                          ? "text-slate-300 hover:text-white"
                          : "text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer font-medium">
                <input
                  type="checkbox"
                  checked={showOtherSectorSolutions}
                  onChange={(e) => {
                    setShowOtherSectorSolutions(e.target.checked);
                    setSolCategory("todos");
                  }}
                  className="rounded border-slate-400"
                />
                <span>Ver também conteúdos de outros setores</span>
              </label>
              <span
                data-testid="solutions-count"
                className={`font-mono tabular-nums ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {filteredSolutions.length} {filteredSolutions.length === 1 ? "item" : "itens"}
              </span>
            </div>
          </div>

          {/* Solutions Grid */}
          {filteredSolutions.length === 0 ? (
            <div
              className={`mt-6 rounded-2xl border p-8 text-center ${
                isDark
                  ? "border-white/10 bg-[#0D1526] text-slate-300"
                  : "border-slate-200 bg-white text-slate-600"
              }`}
            >
              <p className="text-sm font-semibold">
                Nenhum conteúdo encontrado com esse filtro.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSolCategory("todos");
                  setSolQuery("");
                }}
                className={`mt-3 text-xs font-semibold underline underline-offset-4 cursor-pointer ${
                  isDark ? "text-amber-300" : "text-sky-800"
                }`}
              >
                Limpar busca e ver itens para {blueprint.personaShortLabel}
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredSolutions.map((item, idx) => (
                <article
                  key={item.id}
                  className={`rounded-2xl border border-b-[3px] ${BRAND_BOTTOM_ACCENTS[idx % BRAND_BOTTOM_ACCENTS.length]} p-5 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ${
                    isDark
                      ? "border-white/10 bg-[#0D1526] hover:border-white/25"
                      : "border-slate-200/90 bg-white hover:border-slate-300"
                  }`}
                >
                  <div>
                    <p
                      className={`text-xs font-medium ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {item.categoryLabel} · {item.format} · {item.readingTime}
                    </p>
                    <h3
                      className={`mt-2 text-base font-bold leading-snug ${
                        isDark ? "text-white" : "text-slate-950"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {item.summary}
                    </p>
                  </div>

                  <div
                    className={`mt-4 pt-4 border-t flex items-center justify-between gap-3 ${
                      isDark ? "border-white/10" : "border-slate-200/80"
                    }`}
                  >
                    <span
                      className={`text-[11px] truncate ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {item.verifiedSource}
                    </span>
                    <Link
                      to={item.route}
                      className={`text-xs font-semibold inline-flex items-center gap-1 shrink-0 whitespace-nowrap ${
                        isDark ? "text-amber-300 hover:text-amber-200" : "text-sky-800 hover:text-sky-950"
                      }`}
                    >
                      <span>Abrir</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 04: MARKETPLACE DE BEM-ESTAR INDIVIDUAL E SOCIAL DE BRASÍLIA-DF (Pre-Filtered) */}
      <section
        id="marketplace-df"
        data-testid="brasilia-marketplace-section"
        className={`scroll-mt-20 border-t transition-colors duration-300 ${
          isDark
            ? "border-white/10 bg-[#0A101C] text-slate-100"
            : "border-slate-200/90 bg-white text-slate-900"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
          {/* Editorial Intro Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p
                className={`text-xs font-semibold ${
                  isDark ? "text-amber-300" : "text-sky-800"
                }`}
              >
                04. {narrative.marketplaceBridge.eyebrow}
              </p>
              <h2
                className={`mt-2 text-2xl sm:text-4xl font-bold tracking-tight [text-wrap:balance] ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                {narrative.marketplaceBridge.headline}
              </h2>
              <p
                className={`mt-3 text-sm sm:text-base leading-relaxed ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {narrative.marketplaceBridge.subcopy}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#adesao-parceiros"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>
                    {blueprint.isCitizen
                      ? "Receber avisos de atividades no DF"
                      : "Aderir ou cadastrar serviço no DF"}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <span className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  Curadoria oficial · Impact HUB Brasília · {ra.name} ({ra.romanCode})
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/10 min-h-[240px]">
              {!parkImgFailed ? (
                <img
                  src={wellnessParkImg}
                  alt="Grupo de moradores e famílias praticando respiração consciente ao amanhecer no Parque da Cidade em Brasília-DF"
                  referrerPolicy="no-referrer"
                  onError={() => setParkImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-emerald-900 to-slate-900 p-6 flex items-end text-white text-sm font-semibold">
                  Rede de Bem-Estar em Brasília-DF
                </div>
              )}
            </div>
          </div>

          {/* Marketplace Filter Bar */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filtrar Marketplace de Brasília-DF por categoria"
              className={`flex flex-wrap items-center gap-1 p-1 rounded-xl border ${
                isDark
                  ? "bg-[#0E1626] border-white/10"
                  : "bg-slate-100/90 border-slate-200"
              }`}
            >
              {visibleMarketplaceTabs.map((tab) => {
                const active = mktCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    data-testid={`marketplace-tab-${tab.id}`}
                    onClick={() => setMktCategory(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? isDark
                          ? "bg-amber-400 text-slate-950"
                          : "bg-white text-slate-950 shadow-xs"
                        : isDark
                          ? "text-slate-300 hover:text-white"
                          : "text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-medium">
                <input
                  type="checkbox"
                  checked={showOtherSectorMarketplace}
                  onChange={(e) => {
                    setShowOtherSectorMarketplace(e.target.checked);
                    setMktCategory("todos");
                  }}
                  className="rounded border-slate-400"
                />
                <span>Ver também soluções de outros setores</span>
              </label>

              <div className="relative w-full sm:w-56">
                <Search
                  className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={mktQuery}
                  onChange={(e) => setMktQuery(e.target.value)}
                  aria-label="Buscar no Marketplace de Brasília-DF"
                  placeholder="Filtrar programas..."
                  className={`w-full min-h-[40px] pl-9 pr-3 py-1.5 rounded-xl border text-xs ${
                    isDark
                      ? "bg-[#0E1626] border-white/15 text-white placeholder:text-slate-500"
                      : "bg-white border-slate-300 text-slate-900 placeholder:text-slate-400"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Marketplace Grid with 100% Cinema-Grade Studio Photography + Brand Bottom Accent */}
          <div
            data-testid="marketplace-grid"
            className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredOfferings.map((offer, idx) => {
              const sectorMatch = offer.sectors.includes(sectorId);
              const photo = MARKETPLACE_CARD_IMAGES[offer.id];
              const imgFailed = Boolean(failedOfferImages[offer.id]);
              const bottomAccent = BRAND_BOTTOM_ACCENTS[idx % BRAND_BOTTOM_ACCENTS.length];
              return (
                <article
                  key={offer.id}
                  data-testid={`marketplace-card-${offer.id}`}
                  className={`rounded-2xl border border-b-[3px] ${bottomAccent} overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ${
                    sectorMatch
                      ? isDark
                        ? "border-white/15 bg-[#0E1626]"
                        : "border-slate-200/90 bg-white"
                      : isDark
                        ? "border-white/10 bg-[#0E1626]/75"
                        : "border-slate-200 bg-[#FAF9F6]"
                  }`}
                >
                  <div>
                    {/* 16:10 Cinema-Grade Studio Photo Header */}
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-900 relative">
                      {photo && !imgFailed ? (
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedOfferImages((prev) => ({ ...prev, [offer.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#0B2545] via-[#0369A1] to-[#0F766E] p-4 flex items-end text-white text-xs font-semibold">
                          {offer.categoryLabel}
                        </div>
                      )}
                    </div>

                    <div className="p-5 pb-0">
                      <p
                        className={`text-xs font-medium ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {offer.categoryLabel} · {offer.modality}
                      </p>
                      <h3
                        className={`mt-2 text-base sm:text-lg font-bold leading-snug ${
                          isDark ? "text-white" : "text-slate-950"
                        }`}
                      >
                        {offer.title}
                      </h3>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          isDark ? "text-amber-300" : "text-sky-800"
                        }`}
                      >
                        {offer.provider}
                      </p>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        {offer.outcomeSummary}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`mx-5 mb-5 mt-5 pt-4 border-t space-y-3 ${
                      isDark ? "border-white/10" : "border-slate-200/80"
                    }`}
                  >
                    <p
                      className={`text-xs ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {offer.accessModel} · {offer.normsCovered.join(" / ")}
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                      {offer.route ? (
                        offer.route.startsWith("#") ? (
                          <a
                            href={offer.route}
                            className={`text-xs font-semibold inline-flex items-center gap-1 underline underline-offset-4 ${
                              isDark ? "text-amber-300" : "text-sky-800"
                            }`}
                          >
                            <span>{offer.ctaLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={offer.route}
                            className={`text-xs font-semibold inline-flex items-center gap-1 underline underline-offset-4 ${
                              isDark ? "text-amber-300" : "text-sky-800"
                            }`}
                          >
                            <span>{offer.ctaLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        )
                      ) : null}

                      {offer.externalUrl && (
                        <a
                          href={offer.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`text-xs font-semibold inline-flex items-center gap-1 ${
                            offer.route
                              ? isDark
                                ? "text-slate-300 hover:text-white"
                                : "text-slate-600 hover:text-slate-950"
                              : isDark
                                ? "text-amber-300 underline underline-offset-4"
                                : "text-sky-800 underline underline-offset-4"
                          }`}
                        >
                          <span>{offer.route ? "Site oficial" : offer.ctaLabel}</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Closing Conversion & Adhesion Form */}
          <div
            id="adesao-parceiros"
            className={`mt-14 scroll-mt-24 rounded-3xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
              isDark
                ? "border-white/15 bg-[#0D1526]"
                : "border-slate-200 bg-[#F8FAFC]"
            }`}
          >
            <div className="lg:col-span-5 space-y-3">
              <p
                className={`text-xs font-semibold ${
                  isDark ? "text-amber-300" : "text-sky-800"
                }`}
              >
                {blueprint.isCitizen
                  ? `Comunidade Brasília-DF · ${ra.name} (${ra.romanCode})`
                  : `Adesão Oficial · Brasília-DF · ${ra.name} (${ra.romanCode})`}
              </p>
              <h3
                className={`text-2xl sm:text-3xl font-bold tracking-tight [text-wrap:balance] ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                {narrative.closingConversionBanner.headline}
              </h3>
              <p
                className={`text-sm leading-relaxed ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {narrative.closingConversionBanner.subcopy}
              </p>
              <p
                className={`text-xs font-semibold pt-1 ${
                  isDark ? "text-emerald-300" : "text-emerald-800"
                }`}
              >
                {narrative.closingConversionBanner.riskReversalNote}
              </p>
            </div>

            <form
              onSubmit={handlePartnerSubmit}
              className={`lg:col-span-7 rounded-2xl border p-5 sm:p-6 space-y-4 ${
                isDark
                  ? "border-white/10 bg-[#080E1A]"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setInterestType(opt.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      interestType === opt.id
                        ? isDark
                          ? "border-amber-400 bg-amber-400/15 text-white"
                          : "border-sky-700 bg-sky-50 text-sky-950"
                        : isDark
                          ? "border-white/10 text-slate-300 hover:border-white/25"
                          : "border-slate-200 text-slate-600 hover:border-slate-400"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="partner-name"
                    className={`block text-xs font-semibold mb-1 ${
                      isDark ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    Nome completo *
                  </label>
                  <input
                    id="partner-name"
                    data-testid="partner-name-input"
                    type="text"
                    required
                    value={partnerName}
                    onChange={(e) => setPartnerName(e.target.value)}
                    placeholder="Seu nome"
                    className={`w-full min-h-[42px] px-3 py-2 rounded-xl border text-sm ${
                      isDark
                        ? "bg-[#0D1526] border-white/15 text-white"
                        : "bg-slate-50 border-slate-300 text-slate-900"
                    }`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="partner-email"
                    className={`block text-xs font-semibold mb-1 ${
                      isDark ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    {blueprint.isCitizen ? "Seu melhor e-mail *" : "E-mail profissional ou pessoal *"}
                  </label>
                  <input
                    id="partner-email"
                    data-testid="partner-email-input"
                    type="email"
                    required
                    value={partnerEmail}
                    onChange={(e) => setPartnerEmail(e.target.value)}
                    placeholder={
                      blueprint.isCitizen ? "voce@exemplo.com" : "voce@organizacao.df.gov.br"
                    }
                    className={`w-full min-h-[42px] px-3 py-2 rounded-xl border text-sm ${
                      isDark
                        ? "bg-[#0D1526] border-white/15 text-white"
                        : "bg-slate-50 border-slate-300 text-slate-900"
                    }`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="partner-org"
                    className={`block text-xs font-semibold mb-1 ${
                      isDark ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    {blueprint.isCitizen
                      ? "Bairro, quadra ou condomínio (opcional)"
                      : "Organização / Escola / Empresa / Coletivo"}
                  </label>
                  <input
                    id="partner-org"
                    type="text"
                    value={partnerOrg}
                    onChange={(e) => setPartnerOrg(e.target.value)}
                    placeholder={
                      blueprint.isCitizen
                        ? `Ex: Quadra em ${ra.name}`
                        : `Ex: Organização em ${ra.name}`
                    }
                    className={`w-full min-h-[42px] px-3 py-2 rounded-xl border text-sm ${
                      isDark
                        ? "bg-[#0D1526] border-white/15 text-white"
                        : "bg-slate-50 border-slate-300 text-slate-900"
                    }`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="partner-whatsapp"
                    className={`block text-xs font-semibold mb-1 ${
                      isDark ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    WhatsApp (opcional)
                  </label>
                  <input
                    id="partner-whatsapp"
                    type="tel"
                    value={partnerWhatsapp}
                    onChange={(e) => setPartnerWhatsapp(e.target.value)}
                    placeholder="(61) 99999-0000"
                    className={`w-full min-h-[42px] px-3 py-2 rounded-xl border text-sm ${
                      isDark
                        ? "bg-[#0D1526] border-white/15 text-white"
                        : "bg-slate-50 border-slate-300 text-slate-900"
                    }`}
                  />
                </div>
              </div>

              {submitError && (
                <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {submitError}
                </p>
              )}

              {submitSuccessId && (
                <div
                  role="status"
                  data-testid="partner-submit-success"
                  className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-xs font-semibold text-emerald-800 dark:text-emerald-200 flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Registro confirmado para {blueprint.personaShortLabel} em {ra.name}! Nossa
                    equipe no Impact HUB Brasília acompanhará sua solicitação.
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                data-testid="partner-submit-btn"
                className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                <span>
                  {submitting
                    ? "Registrando..."
                    : narrative.closingConversionBanner.primaryActionLabel}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
