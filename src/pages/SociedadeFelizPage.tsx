import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Download,
  FileText,
  Landmark,
  ShieldCheck,
  Users,
} from "lucide-react";
import heroCidadeFeliz from "@/assets/images/sociedade_hero_cidade_feliz_1795997849874.jpg";
import campanhaOnibusTv from "@/assets/images/sociedade_campanha_onibus_tv_1795997851014.jpg";
import gestoresMunicipio from "@/assets/images/sociedade_gestores_municipio_1795997851257.jpg";
import premioCinema from "@/assets/images/premio_cinema_1795986061180.jpg";
import premioTeatro from "@/assets/images/premio_teatro_1795986062733.jpg";
import premioNatureza from "@/assets/images/premio_natureza_1795986062557.jpg";
import premioLivros from "@/assets/images/premio_livros_1795986066055.jpg";
import {
  CURATED_MARKETPLACE_CATEGORIES,
  DEMOCRATIZED_PROGRAMS,
  MULTIPLIER_NETWORK_CHANNELS,
  VERIFIED_CIVIC_EVIDENCE,
  type DemocratizedProgramInfo,
} from "@/lib/sociedade-feliz/citizenJourneyEngine";
import { downloadMunicipalPlaybookPdf } from "@/lib/sociedade-feliz/municipalPlaybookPdf";
import ProgramDetailModal from "@/components/sociedade-feliz/ProgramDetailModal";
import CitizenPermaFunnel from "@/components/sociedade-feliz/CitizenPermaFunnel";
import { EducatorStudioFooterTrigger } from "@/components/estudio-educador/EducatorStudioGateModal";
import MunicipalPlaybookModal from "@/components/sociedade-feliz/MunicipalPlaybookModal";

const PARTNER_REWARD_PREVIEW = [
  {
    title: "Cinema & Cultura",
    detail: "Ingressos de parceiros locais",
    image: premioCinema,
  },
  {
    title: "Teatro & Música",
    detail: "Espetáculos na sua cidade",
    image: premioTeatro,
  },
  {
    title: "Parques & Natureza",
    detail: "Experiências ao ar livre",
    image: premioNatureza,
  },
  {
    title: "Livros & Oficinas",
    detail: "Curadoria de bem-estar",
    image: premioLivros,
  },
] as const;

const CITIZEN_CYCLE_STEPS = [
  {
    num: "01",
    title: "Cadastro simples e PERMA+V Express",
    body: "Em 60 segundos você informa sua intenção, tempo disponível e responde às 6 dimensões de bem-estar.",
  },
  {
    num: "02",
    title: "Acesso gratuito à trilha certa",
    body: "Jovens seguem para a trilha inspirada em Yale; adultos para o eixo ideal dos 7 Eixos; empresas para o Hub NR-1 gratuito.",
  },
  {
    num: "03",
    title: "Provinha da Alegria & Diplominha",
    body: "Ao concluir cada módulo, você faz a provinha online com nota na hora, baixa seu Diplominha em PDF e soma XPs.",
  },
  {
    num: "04",
    title: "Sorteios de parceiros & cidade mais feliz",
    body: "Seus XPs concorrem gratuitamente a experiências de bem-estar enquanto dados anonimizados ajudam o município.",
  },
] as const;

export default function SociedadeFelizPage() {
  const navigate = useNavigate();
  const [selectedProgram, setSelectedProgram] = useState<DemocratizedProgramInfo | null>(null);
  const [activeChannelId, setActiveChannelId] = useState<string>(MULTIPLIER_NETWORK_CHANNELS[0].id);
  const [playbookOpen, setPlaybookOpen] = useState(false);
  const [playbookTab, setPlaybookTab] = useState<"municipio" | "empresa">("municipio");
  const [playbookCity, setPlaybookCity] = useState("");
  const [directPdfToast, setDirectPdfToast] = useState(false);

  const activeChannel =
    MULTIPLIER_NETWORK_CHANNELS.find((c) => c.id === activeChannelId) ??
    MULTIPLIER_NETWORK_CHANNELS[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openPlaybook = (tab: "municipio" | "empresa", city = "") => {
    setPlaybookTab(tab);
    setPlaybookCity(city);
    setPlaybookOpen(true);
  };

  const handleDirectPdf = () => {
    downloadMunicipalPlaybookPdf();
    setDirectPdfToast(true);
    window.setTimeout(() => setDirectPdfToast(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#08101C] text-[#0F172A] dark:text-slate-100">
      {/* Discrete Demonstrative Notice Bar */}
      <div className="bg-[#08151E] text-slate-200 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="text-slate-300">
            Versão demonstrativa de validação · Modelo Cívico de Democratização (portal oficial preservado).
          </p>
          <Link
            to="/"
            className="font-semibold text-[#F59E0B] hover:underline whitespace-nowrap shrink-0"
          >
            Voltar ao portal oficial
          </Link>
        </div>
      </div>

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 dark:bg-[#08101C]/95 backdrop-blur-sm border-b border-[#E5DEC9] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <Link
            to="/sociedade-feliz"
            className="font-editorial text-lg font-bold tracking-tight text-[#0F172A] dark:text-white whitespace-nowrap shrink-0"
          >
            Minha Felicidade
          </Link>

          <nav
            aria-label="Navegação principal do modelo cidadão"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <button
              type="button"
              onClick={() => scrollToSection("programas")}
              className="hover:text-[#0F172A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Programas
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("trilha-cidada")}
              className="hover:text-[#0F172A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Trilha Cidadã
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("ecossistema")}
              className="hover:text-[#0F172A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ecossistema
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("plano-municipal")}
              className="hover:text-[#0F172A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Plano Municipal
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection("trilha-cidada")}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Começar grátis
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* 01. HERO CÍVICO CINEMATOGRÁFICO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs sm:text-sm font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                Instituto Felicidade para Todos · Ciência da Felicidade gratuita para toda a sociedade
              </p>

              <h1 className="font-editorial text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-[#0F172A] dark:text-white leading-[1.08] text-balance">
                Ciência da Felicidade gratuita para cidadãos, escolas e empresas da sua cidade.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Em meio à crise global de saúde mental, qualquer pessoa pode fazer um diagnóstico PERMA+V de 60 segundos, desbloquear trilhas científicas sob medida e concorrer a experiências culturais apoiadas por parceiros locais — enquanto ajuda o município com dados 100% anonimizados.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection("trilha-cidada")}
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Descobrir minha trilha gratuita</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => openPlaybook("municipio")}
                  className="min-h-[48px] px-5 py-3 rounded-xl border border-[#D4CBB8] dark:border-slate-700 text-sm font-semibold text-[#0F172A] dark:text-white hover:bg-white dark:hover:bg-slate-900 inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Landmark className="w-4 h-4 text-[#D96B16]" aria-hidden="true" />
                  <span>Plano para Municípios (PDF)</span>
                </button>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                100% gratuito para o cidadão · Sustentado por parceiros éticos · Conformidade LGPD
              </p>
            </div>

            {/* Right Dominant Editorial Photography */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden bg-slate-900 border border-[#DFD7C8] dark:border-slate-800">
                <img
                  src={heroCidadeFeliz}
                  alt="Famílias, jovens e idosos brasileiros caminhando e conversando em praça pública arborizada ao entardecer"
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:h-full object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-6"
                  aria-hidden="true"
                >
                  <p className="text-xs font-medium text-amber-300">
                    Acesso livre · Impacto coletivo mensurável
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-white mt-1 max-w-md leading-snug">
                    Do celular no ônibus até as escolas e empresas: ciência validada convertida em prática diária.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Verified Evidence Strip (PAA v4.0) */}
          <div className="mt-12 pt-8 border-t border-[#E5DEC9] dark:border-slate-800 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VERIFIED_CIVIC_EVIDENCE.map((item) => (
              <div key={item.id} className="space-y-1.5">
                <p className="font-mono text-2xl font-bold tabular-nums text-[#0F172A] dark:text-white">
                  {item.metric}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.context}
                </p>
                <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                  {item.source}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 02. TRÊS PORTAS GRATUITAS PARA A SOCIEDADE (CARDS ESCANEÁVEIS + MODAL SABER MAIS) */}
        <section
          id="programas"
          className="bg-white dark:bg-[#0D1526] border-y border-[#E5DEC9] dark:border-slate-800 py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                01. Portas de entrada gratuitas
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-white text-balance">
                Três programas científicos abertos para diferentes momentos de vida
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Cada pessoa entra pelo caminho mais relevante para sua realidade — com apoio da mentora AlegrIA, vídeos em português e dinâmicas práticas.
              </p>
            </div>

            {/* Asymmetric Editorial Grid (Lead 7-Eixos + Youth + Corporate NR-1) */}
            <div className="grid lg:grid-cols-12 gap-6 items-stretch">
              {DEMOCRATIZED_PROGRAMS.map((program, idx) => (
                <article
                  key={program.id}
                  className={`${
                    idx === 0 ? "lg:col-span-5" : idx === 1 ? "lg:col-span-4" : "lg:col-span-3"
                  } rounded-2xl bg-[#FAF8F3] dark:bg-[#111B30] border border-[#E2DACB] dark:border-slate-800 p-6 flex flex-col justify-between gap-6`}
                >
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-bold text-[#D96B16] dark:text-[#F59E0B]">
                        {program.numberLabel}
                      </span>{" "}
                      · {program.audience}
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white leading-snug">
                      {program.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {program.shortSummary}
                    </p>
                    <p className="text-xs font-mono text-[#0F766E] dark:text-[#2DD4BF]">
                      {program.durationLabel}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E5DEC9] dark:border-slate-800">
                    <button
                      type="button"
                      data-testid={`program-more-${program.id}`}
                      onClick={() => setSelectedProgram(program)}
                      className="min-h-[40px] px-4 py-2 rounded-xl bg-[#08151E] hover:bg-[#0F766E] dark:bg-white dark:text-[#08151E] dark:hover:bg-[#2DD4BF] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Saber mais
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(program.accessRoute)}
                      className="min-h-[40px] px-2 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <span>{program.accessCta}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03. EXPERIÊNCIA INTERATIVA CIDADÃ: PERMA+V EXPRESS + GAMIFICAÇÃO & PRÊMIOS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-2.5">
              <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                02. Troca justa: pesquisa rápida por acesso gratuito + premiações
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-white text-balance">
                Teste agora a jornada do cidadão e veja como nasce o mapa da cidade
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              O cidadão responde seu perfil, tempo diário e PERMA+V Express em 1 minuto, recebe a trilha ideal e já passa a concorrer a experiências de bem-estar dos parceiros ao fazer as Provinhas da Alegria.
            </p>
          </div>

          {/* 4-Step Visual Flow Strip */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CITIZEN_CYCLE_STEPS.map((item) => (
              <div
                key={item.num}
                className="pt-4 border-t-2 border-[#0F766E]/35 dark:border-[#2DD4BF]/35 space-y-1.5"
              >
                <p className="font-mono text-xs font-bold text-[#D96B16] dark:text-[#F59E0B]">
                  Passo {item.num}
                </p>
                <h3 className="text-base font-bold text-[#0F172A] dark:text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Citizen Funnel + Municipal Observatory */}
          <CitizenPermaFunnel
            onOpenMunicipalPlaybook={(city) => openPlaybook("municipio", city)}
          />

          {/* Partner Rewards Showcase connected to Provinha da Alegria */}
          <div className="pt-4 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#B45309] dark:text-[#F59E0B]">
                  Estímulo real à conclusão · Provinha da Alegria & Diplominhas
                </p>
                <h3 className="font-editorial text-2xl font-bold text-[#0F172A] dark:text-white">
                  Experiências de bem-estar sorteadas com apoio de parceiros locais
                </h3>
              </div>
              <button
                type="button"
                onClick={() => navigate("/provinha-da-alegria")}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-[#D96B16]/45 text-xs sm:text-sm font-semibold text-[#B45309] dark:text-[#F59E0B] hover:bg-amber-50 dark:hover:bg-amber-950/30 inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>Testar a Provinha da Alegria</span>
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PARTNER_REWARD_PREVIEW.map((reward) => (
                <div
                  key={reward.title}
                  className="rounded-xl overflow-hidden bg-white dark:bg-[#111A2E] border border-[#E2DACB] dark:border-slate-800"
                >
                  <div className="aspect-video bg-slate-900 overflow-hidden">
                    <img
                      src={reward.image}
                      alt={`${reward.title} — ${reward.detail}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3.5">
                    <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                      {reward.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {reward.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04. ECOSSISTEMA MULTIPLICADOR + MARKETPLACE CURADO DE BEM-ESTAR */}
        <section
          id="ecossistema"
          className="bg-white dark:bg-[#0D1526] border-y border-[#E5DEC9] dark:border-slate-800 py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {/* Multiplier Network Split with Bus TV Campaign Photo */}
            <div className="grid lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                    03. Como o projeto escala sem cobrar do cidadão
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-white text-balance">
                    Efeito multiplicador em rede: ônibus, TV pública, empresas e parceiros
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    Em vez de depender de verba milionária de marketing, o modelo conecta canais públicos, empresas ativadas pela NR-1 e redes de impacto já presentes na comunidade.
                  </p>
                </div>

                {/* Interactive Channel Selector */}
                <div className="space-y-4">
                  <div
                    role="tablist"
                    aria-label="Canais da rede multiplicadora"
                    className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#FAF8F3] dark:bg-[#08101C] border border-[#E2DACB] dark:border-slate-800"
                  >
                    {MULTIPLIER_NETWORK_CHANNELS.map((ch) => {
                      const active = ch.id === activeChannel.id;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveChannelId(ch.id)}
                          className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? "bg-[#0F766E] text-white"
                              : "text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white"
                          }`}
                        >
                          {ch.number}. {ch.actor}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Channel Detail Panel */}
                  <div className="p-5 rounded-2xl bg-[#FAF8F3] dark:bg-[#111B30] border border-[#E2DACB] dark:border-slate-800 space-y-3">
                    <h3 className="font-editorial text-xl font-bold text-[#0F172A] dark:text-white">
                      {activeChannel.title}
                    </h3>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {activeChannel.mechanism}
                    </p>
                    <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                      Efeito de escala: {activeChannel.multiplierEffect}
                    </p>
                    <div className="pt-2 border-t border-[#E5DEC9] dark:border-slate-700/70 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                      {activeChannel.examples.map((ex) => (
                        <span key={ex} className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden bg-slate-900 border border-[#DFD7C8] dark:border-slate-800">
                  <img
                    src={campanhaOnibusTv}
                    alt="Passageira sorrindo em ônibus urbano brasileiro enquanto observa tela digital com campanha educativa de bem-estar"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-6 space-y-1"
                    aria-hidden="true"
                  >
                    <p className="text-xs font-medium text-amber-300">
                      Campanha de baixo custo · Alto alcance urbano
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white max-w-md leading-snug">
                      QR Code na TV dos ônibus, TV pública, escolas e empresas: o cidadão acessa em 10 segundos durante a rotina.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Curated Wellbeing Marketplace & Ethics Wall */}
            <div className="pt-12 border-t border-[#E5DEC9] dark:border-slate-800 space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-2xl space-y-2">
                  <p className="text-xs font-semibold text-[#D96B16] dark:text-[#F59E0B]">
                    04. Sustentabilidade financeira ética · Anunciantes & Marketplace Curado
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white text-balance">
                    Como empresas e profissionais de bem-estar financiam a gratuidade
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Separação rigorosa:</strong> apoiadores e o Marketplace financiam a operação gratuita e os prêmios sem jamais interferir na curadoria científica dos cursos.
                  </span>
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {CURATED_MARKETPLACE_CATEGORIES.map((cat) => (
                  <div
                    key={cat.id}
                    className="p-5 rounded-2xl bg-[#FAF8F3] dark:bg-[#111B30] border border-[#E2DACB] dark:border-slate-800 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <h3 className="text-base font-bold text-[#0F172A] dark:text-white leading-snug">
                        {cat.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {cat.roleInEcosystem}
                      </p>
                    </div>
                    <p className="text-xs text-[#0F766E] dark:text-[#2DD4BF] pt-3 border-t border-[#E5DEC9] dark:border-slate-800">
                      {cat.curationRule}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 05. DESTAQUE FINAL: PLANO DE IMPLEMENTAÇÃO EM MUNICÍPIOS & EMPRESAS (COM PDF) */}
        <section
          id="plano-municipal"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20"
        >
          <div className="rounded-2xl bg-[#08151E] text-white overflow-hidden grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6">
              <p className="text-xs font-semibold text-[#F59E0B]">
                05. Manual pronto para secretarias, prefeituras e lideranças empresariais
              </p>

              <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight text-balance">
                Leve o Plano de Implementação de 90 Dias para seu município ou empresa
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Estruturado com design gráfico instrucional, infográfico de 4 fases, matriz de divulgação gratuita (TV dos ônibus, TV pública, escolas, UBS e redes parceiras como Nova Acrópole e Rede Amigos do Bem) e governança LGPD completa.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  data-testid="open-municipal-playbook-btn"
                  onClick={() => openPlaybook("municipio")}
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Abrir Plano de Implementação em Municípios</span>
                </button>

                <button
                  type="button"
                  onClick={handleDirectPdf}
                  className="min-h-[48px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Baixar PDF direto</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-slate-300">
                <button
                  type="button"
                  onClick={() => openPlaybook("empresa")}
                  className="inline-flex items-center gap-1.5 text-[#2DD4BF] hover:underline font-semibold cursor-pointer"
                >
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  <span>Ver Guia Corporativo (NR-1 & Famílias)</span>
                </button>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-amber-300" aria-hidden="true" />
                  <span>Escolas · Empresas · Prefeituras</span>
                </span>
              </div>

              {directPdfToast && (
                <p role="status" className="text-xs font-semibold text-emerald-300">
                  Manual Municipal (PDF · 3 páginas) gerado e baixado com sucesso.
                </p>
              )}
            </div>

            <div className="lg:col-span-5 min-h-[260px] bg-slate-900">
              <img
                src={gestoresMunicipio}
                alt="Gestores públicos, diretores de escola e lideranças de RH brasileiros reunidos em mesa iluminada analisando gráficos de bem-estar municipal"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-[#E5DEC9] dark:border-slate-800 bg-white dark:bg-[#0B1220]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            Instituto Felicidade para Todos · Versão demonstrativa de validação cívica (`/sociedade-feliz`). Conteúdo educacional — não substitui atendimento clínico (CVV 188).
          </p>
          <div className="flex flex-wrap items-center gap-5 font-medium">
            <Link to="/" className="hover:text-[#0F172A] dark:hover:text-white">
              Portal Oficial
            </Link>
            <Link to="/ciencia-da-felicidade/curso" className="hover:text-[#0F172A] dark:hover:text-white">
              Formação 7 Eixos
            </Link>
            <Link to="/ciencia-do-bem-estar" className="hover:text-[#0F172A] dark:hover:text-white">
              Ciência do Bem-Estar
            </Link>
            <Link to="/playbook-nr1" className="hover:text-[#0F172A] dark:hover:text-white">
              Hub NR-1
            </Link>
            <Link
              to="/cidade-feliz-studio"
              data-testid="footer-city-studio-cta"
              className="font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
            >
              Estúdio White-Label (Cidades & NR-1)
            </Link>
            <EducatorStudioFooterTrigger variant="link" />
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProgramDetailModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onStartCitizenFunnel={() => scrollToSection("trilha-cidada")}
      />

      <MunicipalPlaybookModal
        open={playbookOpen}
        initialCity={playbookCity}
        initialTab={playbookTab}
        onClose={() => setPlaybookOpen(false)}
      />
    </div>
  );
}
