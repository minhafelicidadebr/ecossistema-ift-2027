import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Lock,
  Mail,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import InstituteLogo from "@/components/InstituteLogo";
import Footer from "@/components/Footer";
import EscolasCrisisScienceSection from "@/components/escolas/EscolasCrisisScienceSection";
import PilotSelectionModal from "@/components/escolas/PilotSelectionModal";
import ScientificEvidenceSection from "@/components/escolas/ScientificEvidenceSection";
import Ecosystem360Section from "@/components/escolas/Ecosystem360Section";
import PilotPlansAndScopeSection from "@/components/escolas/PilotPlansAndScopeSection";
import BnccAlignmentSeal from "@/components/escolas/BnccAlignmentSeal";
import {
  ESCOLAS_FAQ,
  HERO_ANCHOR_METRICS,
  IMPLEMENTATION_STEPS,
  PILOT_PLANS,
  type PilotPlanId,
} from "@/lib/escolas/escolasEvidenceData";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import heroCinemaPhoto from "@/assets/images/escolas_hero_hollywood_1796502613614.jpg";
import transformationCinemaPhoto from "@/assets/images/escolas_transformacao_hollywood_1796502619136.jpg";

/**
 * Landing institucional de aquisição de Escolas Piloto (`/escolas`).
 * Identidade visual alinhada à Home Warm Prism Daylight Editorial e Estúdio Solar Prismático.
 * Linguagem 100% defensável: plataforma brasileira independente,
 * informada por evidências científicas, piloto assistido, LGPD Art. 14 e NR-1.
 */

const TOP_NAV_LINKS = [
  { href: "#crise-escolar", label: "Crise & Ciência" },
  { href: "#evidencias", label: "Evidências" },
  { href: "#ecossistema", label: "Ecossistema 360°" },
  { href: "#como-funciona", label: "Como funciona" },
] as const;

export default function EscolasLandingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const { toast } = useToast();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pilotModalOpen, setPilotModalOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<PilotPlanId>("escola_viva");
  const [scopeSummary, setScopeSummary] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [form, setForm] = useState({
    name: "",
    role: "",
    institution: "",
    municipality: "",
    students: "",
    email: "",
    phone: "",
    consent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Alinha com o modo luminoso editorial da Home principal
  useLayoutEffect(() => {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("mf_theme_v2", "light");
    window.dispatchEvent(new CustomEvent("mf-theme-change", { detail: { dark: false } }));
  }, []);

  // Garante rolagem precisa quando o usuário acessa `/escolas#cenarios` ou qualquer âncora da página
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    const timer = window.setTimeout(() => {
      if (id === "cenarios") {
        window.scrollTo({
          top: 0,
          behavior: shouldReduceMotion ? "auto" : "smooth",
        });
        return;
      }
      const target = document.getElementById(id);
      target?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [location.hash, shouldReduceMotion]);

  const selectedPlan =
    PILOT_PLANS.find((plan) => plan.id === selectedPlanId) ?? PILOT_PLANS[1];

  const handleSelectPlanAndScroll = (
    planId: PilotPlanId,
    customScope?: string,
    suggestedStudents?: number,
  ) => {
    setSelectedPlanId(planId);
    if (customScope) {
      setScopeSummary(customScope);
    }
    if (suggestedStudents) {
      setForm((prev) => ({ ...prev, students: String(suggestedStudents) }));
    }
    const target = document.getElementById("formulario");
    target?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleApplyFromPilotModal = () => {
    setPilotModalOpen(false);
    handleSelectPlanAndScroll(
      "ecossistema_360",
      "Candidatura Seleção 2027 — Uma das 5 Escolas Piloto (Ecossistema Completo + Base Científica NR-1 + Mentorias & Palestras do Instituto)",
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consent || !form.name.trim() || !form.email.trim() || !form.institution.trim()) {
      toast({ title: "Preencha os campos obrigatórios", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const messageLines = [
        `Modalidade selecionada: ${selectedPlan.name} (${selectedPlan.tag})`,
        `Função: ${form.role.trim() || "Não informada"}`,
        `Nº aproximado de alunos: ${form.students.trim() || "Não informado"}`,
        `Telefone: ${form.phone.trim() || "Não informado"}`,
      ];
      if (scopeSummary) {
        messageLines.push(`Simulação de escopo: ${scopeSummary}`);
      }

      // Registra também na Central Unificada de Leads do Ecossistema (/admin/leads)
      let ecosystemOk = false;
      try {
        const ecoRes = await fetch("/api/leads/ecosystem", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            category: "escola_piloto",
            name: form.name.trim(),
            organization: form.institution.trim(),
            role: form.role.trim(),
            email: form.email.trim(),
            whatsapp: form.phone.trim(),
            cityState: form.municipality.trim(),
            supportType: "escola_piloto_2027",
            message: messageLines.join(" | "),
            sourcePage: "/escolas",
          }),
        });
        ecosystemOk = ecoRes.ok;
      } catch {
        // Fallback silencioso
      }

      const { error } = await supabase.from("leads").insert({
        name: form.name.trim(),
        email: form.email.trim(),
        organization: form.institution.trim(),
        city: form.municipality.trim() || null,
        segment: "escolar",
        message: messageLines.join("\n"),
      });

      if (error && !ecosystemOk) throw error;
      setSubmitted(true);
    } catch (err) {
      toast({
        title: "Erro ao enviar solicitação",
        description: err instanceof Error ? err.message : "Tente novamente em instantes.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF9F5] dark:bg-[#111622] text-[#162033] dark:text-[#F6F2EB] font-ui overflow-x-clip">
      {/* Skip link WCAG AA */}
      <a
        href="#conteudo-escolas"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#162033] focus:text-white focus:text-sm focus:font-semibold"
      >
        Ir para o conteúdo principal
      </a>

      {/* Strict 3-Zone Editorial Top Bar (matching LandingPage) */}
      <header className="sticky top-0 z-40 h-16 bg-[#FAF9F5]/95 dark:bg-[#111622]/95 backdrop-blur-md border-b border-[#E8E2D5] dark:border-[#242D3F]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          <Link
            to="/"
            aria-label="Instituto Felicidade para Todos — Voltar à página inicial"
            className="inline-flex items-center shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] rounded-lg"
          >
            <InstituteLogo size="sm" />
          </Link>

          <nav
            aria-label="Navegação da página para escolas"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5568] dark:text-slate-300"
          >
            {TOP_NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#162033] dark:hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPilotModalOpen(true)}
              className="hidden sm:inline-flex min-h-[40px] px-4 py-2 rounded-xl bg-[#0B6E75] hover:bg-[#08585E] text-white text-xs font-bold items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FFBD0C]" aria-hidden="true" />
              <span>5 Escolas Piloto</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#162033] dark:text-slate-100 hover:bg-[#EFEAE0] dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FAF9F5] dark:bg-[#161C29] border-b border-[#E8E2D5] dark:border-[#242D3F] px-4 py-4 space-y-1.5 shadow-lg">
            {TOP_NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center min-h-[44px] px-3 rounded-xl text-sm font-semibold text-[#162033] dark:text-slate-100 hover:bg-[#EFEAE0] dark:hover:bg-slate-800"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setPilotModalOpen(true);
                }}
                className="w-full min-h-[44px] px-4 rounded-xl bg-[#0B6E75] hover:bg-[#08585E] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#FFBD0C]" aria-hidden="true" />
                <span>Seleção 2027 · 5 Escolas Piloto</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="conteudo-escolas">
        {/* ATO 1 — HERO CINEMATOGRÁFICO ESTÚDIO HOLLYWOOD + PROVA CIENTÍFICA NA DOBRA (`#cenarios`) */}
        <section
          id="cenarios"
          aria-labelledby="escolas-hero-heading"
          className="relative overflow-hidden bg-[#101827] text-white scroll-mt-16"
        >
          {/* Full-bleed Hollywood Studio Photograph */}
          <div className="absolute inset-0">
            <img
              src={heroCinemaPhoto}
              alt="Estudantes adolescentes brasileiros sorrindo em diálogo colaborativo com educadora em sala luminosa contemporânea"
              className="w-full h-full object-cover object-center lg:object-[72%_center]"
              loading="eager"
            />
            {/* Explicit CSS directional scrim so Tailwind v3 always preserves crisp AA contrast while revealing golden sunlit classroom */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(16,24,39,0.92) 0%, rgba(16,24,39,0.74) 52%, rgba(16,24,39,0.22) 100%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(16,24,39,0.88) 0%, transparent 50%, rgba(16,24,39,0.25) 100%)",
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-24 pb-14 lg:pb-16">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="max-w-2xl"
            >
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FFBD0C]">
                  Seleção 2027 · 5 Escolas Piloto · Ecossistema Educacional Completo
                </p>
              </div>

              <h1
                id="escolas-hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.04] text-white mb-6 [text-wrap:balance]"
              >
                Ciência da Felicidade na prática.
                <br />
                <span className="text-[#FFBD0C]">Uma comunidade escolar que floresce.</span>
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed mb-8">
                Transforme o clima e o desempenho escolar com a ciência aplicada do bem-estar:
                jornada gamificada para adolescentes,{" "}
                <strong className="text-white font-semibold">
                  Curso Completo de Ciência da Felicidade (7 Eixos) para educadores e colaboradores
                </strong>{" "}
                e{" "}
                <strong className="text-white font-semibold">
                  base científica NR-1 com mais de 3.000 artigos divididos em drivers de bem-estar
                  no trabalho
                </strong>{" "}
                — em um piloto assistido com indicadores agregados.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 mb-8">
                <button
                  type="button"
                  onClick={() => setPilotModalOpen(true)}
                  className="group min-h-[52px] px-7 py-3.5 rounded-xl bg-[#FFBD0C] hover:bg-[#F5B000] text-[#162033] font-bold text-base inline-flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Ver convite das 5 Escolas Piloto</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </button>
                <a
                  href="#crise-escolar"
                  className="min-h-[52px] px-7 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-all"
                >
                  <span>Explorar dados &amp; ciência</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-white/85">
                <BnccAlignmentSeal />
                <div className="flex flex-col gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
                    Mentorias e palestras do Instituto no Piloto 2027
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
                    Privacidade LGPD Art. 14 &amp; sigilo k ≥ 5
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Anchored Verified Science Strip inside Hero Fold */}
            <div className="mt-12 lg:mt-16 pt-8 border-t border-white/15 grid sm:grid-cols-3 gap-6">
              {HERO_ANCHOR_METRICS.map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="text-2xl sm:text-3xl font-display font-bold text-white tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-sm font-semibold text-white/95 leading-snug">{item.label}</p>
                  <p className="text-xs text-white/70">{item.source}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5-Petal Institute Solar Prism Signature Hairline */}
          <div
            className="relative h-1.5 w-full"
            style={{
              background:
                "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)",
            }}
            aria-hidden="true"
          />
        </section>

        {/* ATO 2 — CRISE REAL -> VIRADA CIENTÍFICA & GAMIFICADA (CARTAS 3D + VÍDEO NARRADO + 3 MODAIS) */}
        <EscolasCrisisScienceSection onOpenPilotModal={() => setPilotModalOpen(true)} />

        {/* ATO 3 — PROVA CIENTÍFICA MUNDIAL (BUTÃO/SELIGMAN, DURLAK, YALE) + LASTRO FPT */}
        <ScientificEvidenceSection />

        {/* BANDA CINEMATOGRÁFICA DE TRANSFORMAÇÃO */}
        <section
          aria-label="Transformação vivenciada pelos estudantes e educadores"
          className="relative overflow-hidden"
        >
          <div className="relative min-h-[440px] sm:min-h-[480px] flex items-center">
            <img
              src={transformationCinemaPhoto}
              alt="Círculo de estudantes brasileiros engajados em dinâmica de Educação Positiva ao ar livre em pátio ensolarado"
              className="absolute inset-0 w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(16,24,39,0.92) 0%, rgba(16,24,39,0.72) 55%, rgba(16,24,39,0.22) 100%)",
              }}
            />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
              <div className="max-w-xl text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFBD0C] mb-3">
                  Da Ciência à Rotina Escolar · Seleção 5 Escolas Piloto
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-[1.08] mb-4">
                  Adolescentes que aprendem a cuidar da própria mente — e professores apoiados no
                  processo.
                </h2>
                <p className="text-base sm:text-lg text-white/85 leading-relaxed mb-6">
                  Em poucas semanas, sua escola substitui palestras isoladas por prática contínua de
                  autoconhecimento, regulação emocional, conexões saudáveis e conformidade NR-1 —
                  com mentorias e palestras do Instituto.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setPilotModalOpen(true)}
                    className="min-h-[44px] px-5 rounded-xl bg-[#FFBD0C] hover:bg-[#F5B000] text-[#162033] text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Conhecer pacote das 5 Escolas Piloto</span>
                  </button>
                  <a
                    href="#planos-piloto"
                    className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#FFBD0C] hover:underline transition-colors"
                  >
                    <span>Ver modalidades do Piloto</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ATO 4 — ECOSSISTEMA 360° (CARROSSEL 3D EM SMARTPHONES BRANCOS: 5 MÓDULOS + 7 EIXOS + 4 APPS) */}
        <Ecosystem360Section
          onApplyPilot={(context) => handleSelectPlanAndScroll("ecossistema_360", context)}
        />

        {/* ATO 5 — PLANOS DE PILOTO + SIMULADOR DE ESCOPO EM 10 SEGUNDOS */}
        <PilotPlansAndScopeSection
          selectedPlanId={selectedPlanId}
          onSelectPlanAndScroll={handleSelectPlanAndScroll}
        />

        {/* ATO 6 — JORNADA DE IMPLANTAÇÃO SEM ATRITO (`#como-funciona`) */}
        <section
          id="como-funciona"
          aria-labelledby="como-funciona-heading"
          className="py-20 lg:py-24 bg-[#F5F1E8] dark:bg-[#141A28] border-y border-[#E8E2D5] dark:border-[#242D3F] scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B6E75] dark:text-[#2DD4BF] mb-3">
                Implantação Sem Sobrecarga Para Sua Equipe
              </p>
              <h2
                id="como-funciona-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-[#162033] dark:text-[#F6F2EB] leading-[1.08] mb-4"
              >
                Como funciona o Piloto Assistido em 4 etapas claras
              </h2>
              <p className="text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
                Desenhamos toda a operação para caber no calendário real da escola — com suporte
                dedicado desde a primeira conversa até a apresentação dos resultados.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {IMPLEMENTATION_STEPS.map((step) => (
                <div
                  key={step.stepNumber}
                  className="rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="w-10 h-10 rounded-xl bg-[#162033] dark:bg-[#FFBD0C] text-white dark:text-[#162033] font-display font-bold text-sm flex items-center justify-center tabular-nums">
                        {step.stepNumber}
                      </span>
                      <span className="text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                        {step.timing}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#162033] dark:text-white leading-snug mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#EFEAE0] dark:border-[#242D3F]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B6475] dark:text-slate-400">
                      Entrega da fase
                    </p>
                    <p className="text-xs font-semibold text-[#162033] dark:text-slate-100 mt-0.5">
                      {step.deliverable}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ATO 7A — FAQ ESTRATÉGICO */}
        <section aria-labelledby="faq-escolas-heading" className="py-20 bg-[#FAF9F5] dark:bg-[#111622]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B6E75] dark:text-[#2DD4BF] mb-2">
                Transparência &amp; Governança
              </p>
              <h2
                id="faq-escolas-heading"
                className="text-3xl sm:text-4xl font-display font-bold text-[#162033] dark:text-white"
              >
                Perguntas frequentes da direção escolar
              </h2>
            </div>

            <div className="space-y-3">
              {ESCOLAS_FAQ.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      isOpen
                        ? "bg-white dark:bg-[#171F30] border-[#0B6E75]/40 shadow-sm"
                        : "bg-white/70 dark:bg-[#171F30]/60 border-[#E4DDD0] dark:border-[#273043]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                    >
                      <span className="font-display font-bold text-sm sm:text-base text-[#162033] dark:text-white">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#5B6475] transition-transform ${
                          isOpen ? "rotate-180 text-[#0B6E75]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ATO 7B — FORMULÁRIO INTELIGENTE DE SOLICITAÇÃO DO PILOTO (`#formulario`) */}
        <section
          id="formulario"
          aria-labelledby="formulario-escolas-heading"
          className="py-20 lg:py-24 bg-[#F5F1E8] dark:bg-[#141A28] border-t border-[#E8E2D5] dark:border-[#242D3F] scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Trust & Value Summary */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B6E75] dark:text-[#2DD4BF] mb-3">
                    Próximo Passo Sem Compromisso
                  </p>
                  <h2
                    id="formulario-escolas-heading"
                    className="text-3xl sm:text-4xl font-display font-bold text-[#162033] dark:text-white leading-tight mb-3"
                  >
                    Solicite uma demonstração e proposta do Piloto 2027
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    Nossa equipe responde em até 2 dias úteis com uma demonstração guiada e um
                    desenho sob medida para o número de alunos, educadores e metas da sua escola.
                  </p>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-5 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                    O que você recebe na conversa inicial
                  </p>
                  <ul className="space-y-2.5 text-sm text-[#162033] dark:text-slate-200">
                    {[
                      "Tour ao vivo pela trilha estudantil, Curso 7 Eixos docente e Base Científica NR-1 (+3.000 artigos em drivers de bem-estar)",
                      "Detalhes do pacote das 5 Escolas Piloto: mentorias estratégicas e palestras do Instituto",
                      "Modelo pronto de consentimento parental LGPD Art. 14 e painel agregado k ≥ 5",
                    ].map((guarantee) => (
                      <li key={guarantee} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{guarantee}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 border-t border-[#EFEAE0] dark:border-[#242D3F]">
                    <button
                      type="button"
                      onClick={() => setPilotModalOpen(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#D71765] dark:text-[#FFBD0C]" aria-hidden="true" />
                      <span>Assistir novamente ao convite das 5 Escolas Piloto</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#5B6475] dark:text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">
                    Seus dados institucionais são utilizados exclusivamente para agendar a
                    apresentação do piloto, sem envio de spam ou compartilhamento com terceiros.
                  </p>
                </div>
              </div>

              {/* Right Smart Form */}
              <div className="lg:col-span-7">
                {submitted ? (
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] text-center shadow-sm"
                  >
                    <CheckCircle2 className="w-12 h-12 text-[#0B6E75] dark:text-[#2DD4BF] mx-auto mb-4" />
                    <h3 className="font-display font-bold text-2xl text-[#162033] dark:text-white mb-2">
                      Solicitação recebida com sucesso!
                    </h3>
                    <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 max-w-md mx-auto mb-6 leading-relaxed">
                      Registramos seu interesse no <strong>{selectedPlan.name}</strong>. Nossa
                      equipe entrará em contato em até 2 dias úteis para agendar a demonstração.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="px-6 py-3 rounded-xl bg-[#162033] text-white text-sm font-semibold hover:bg-[#23324D] transition-colors cursor-pointer"
                      >
                        Explorar o ecossistema
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-6 py-3 rounded-xl border border-[#E4DDD0] dark:border-[#273043] text-sm font-semibold text-[#162033] dark:text-white hover:bg-[#FAF9F5] dark:hover:bg-[#1C2538] transition-colors cursor-pointer"
                      >
                        Enviar outro contato
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] shadow-sm space-y-5"
                  >
                    {/* Modalidade Selecionada */}
                    <div>
                      <span className="text-xs font-semibold text-[#4A5568] dark:text-slate-300 mb-2 block">
                        Modalidade de interesse
                      </span>
                      <div className="grid sm:grid-cols-3 gap-2">
                        {PILOT_PLANS.map((plan) => {
                          const active = plan.id === selectedPlanId;
                          return (
                            <button
                              key={plan.id}
                              type="button"
                              onClick={() => setSelectedPlanId(plan.id)}
                              className={`px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                                active
                                  ? "bg-[#162033] text-white border-[#162033] dark:bg-[#FFBD0C] dark:text-[#162033] dark:border-[#FFBD0C]"
                                  : "bg-[#FAF9F5] dark:bg-[#111726] text-[#162033] dark:text-slate-200 border-[#E4DDD0] dark:border-[#273043] hover:border-[#0B6E75]"
                              }`}
                            >
                              <span className="block text-xs font-bold leading-tight">
                                {plan.name}
                              </span>
                              <span
                                className={`block text-[10px] mt-0.5 ${
                                  active
                                    ? "text-white/80 dark:text-[#162033]/80"
                                    : "text-[#5B6475] dark:text-slate-400"
                                }`}
                              >
                                {plan.tag}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      {scopeSummary && (
                        <p className="mt-2.5 text-xs text-[#0B6E75] dark:text-[#2DD4BF] flex items-start gap-1.5 bg-[#EFFCFC] dark:bg-[#0B6E75]/15 px-3 py-2 rounded-lg">
                          <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{scopeSummary}</span>
                        </p>
                      )}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="lead-name"
                          className="text-xs font-semibold text-[#4A5568] dark:text-slate-300 mb-1 block"
                        >
                          Nome completo *
                        </label>
                        <input
                          id="lead-name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-[#DFD7C8] dark:border-[#2C364D] bg-[#FAF9F5] dark:bg-[#111726] text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B6E75]"
                          placeholder="Seu nome completo"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="lead-role"
                          className="text-xs font-semibold text-[#4A5568] dark:text-slate-300 mb-1 block"
                        >
                          Função / Cargo
                        </label>
                        <input
                          id="lead-role"
                          value={form.role}
                          onChange={(e) => setForm({ ...form, role: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#DFD7C8] dark:border-[#2C364D] bg-[#FAF9F5] dark:bg-[#111726] text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B6E75]"
                          placeholder="Ex: Diretor(a), Mantenedor(a), Coordenador(a)"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-institution"
                        className="text-xs font-semibold text-[#4A5568] dark:text-slate-300 mb-1 block"
                      >
                        Escola, rede ou instituição *
                      </label>
                      <input
                        id="lead-institution"
                        value={form.institution}
                        onChange={(e) => setForm({ ...form, institution: e.target.value })}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-[#DFD7C8] dark:border-[#2C364D] bg-[#FAF9F5] dark:bg-[#111726] text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B6E75]"
                        placeholder="Nome da escola, rede municipal ou ONG"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="lead-municipality"
                          className="text-xs font-semibold text-[#4A5568] dark:text-slate-300 mb-1 block"
                        >
                          Cidade / UF
                        </label>
                        <input
                          id="lead-municipality"
                          value={form.municipality}
                          onChange={(e) => setForm({ ...form, municipality: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#DFD7C8] dark:border-[#2C364D] bg-[#FAF9F5] dark:bg-[#111726] text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B6E75]"
                          placeholder="Ex: Brasília / DF"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="lead-students"
                          className="text-xs font-semibold text-[#4A5568] dark:text-slate-300 mb-1 block"
                        >
                          Nº aproximado de alunos
                        </label>
                        <input
                          id="lead-students"
                          value={form.students}
                          onChange={(e) => setForm({ ...form, students: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#DFD7C8] dark:border-[#2C364D] bg-[#FAF9F5] dark:bg-[#111726] text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B6E75]"
                          placeholder="Ex: 180"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="lead-email"
                          className="text-xs font-semibold text-[#4A5568] dark:text-slate-300 mb-1 block"
                        >
                          E-mail institucional *
                        </label>
                        <input
                          id="lead-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-[#DFD7C8] dark:border-[#2C364D] bg-[#FAF9F5] dark:bg-[#111726] text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B6E75]"
                          placeholder="gestor@escola.edu.br"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="lead-phone"
                          className="text-xs font-semibold text-[#4A5568] dark:text-slate-300 mb-1 block"
                        >
                          WhatsApp / Telefone
                        </label>
                        <input
                          id="lead-phone"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#DFD7C8] dark:border-[#2C364D] bg-[#FAF9F5] dark:bg-[#111726] text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B6E75]"
                          placeholder="(61) 99999-9999"
                        />
                      </div>
                    </div>

                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                        className="mt-1 accent-[#0B6E75] w-4 h-4 rounded"
                      />
                      <span className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        Autorizo o contato da equipe do Instituto Felicidade para Todos para
                        apresentação do piloto escolar. Meus dados serão utilizados exclusivamente
                        para esta finalidade.
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={submitting || !form.consent}
                      className="w-full min-h-[52px] py-3.5 px-6 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-[#FFBD0C] dark:text-[#162033] dark:hover:bg-[#F5B000] text-white font-bold text-base shadow-md transition-all disabled:opacity-50 inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {submitting ? (
                        <span>Enviando solicitação...</span>
                      ) : (
                        <>
                          <Mail className="w-4 h-4" aria-hidden="true" />
                          <span>Solicitar demonstração e proposta</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Pop-out Executivo de Seleção das 5 Escolas Piloto 2026 */}
      <PilotSelectionModal
        open={pilotModalOpen}
        onClose={() => setPilotModalOpen(false)}
        onApplyForPilot={handleApplyFromPilotModal}
      />
    </div>
  );
}
