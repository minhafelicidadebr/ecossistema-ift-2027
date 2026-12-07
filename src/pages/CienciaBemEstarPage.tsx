import { useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  GraduationCap,
  Heart,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import logoIcon from "@/assets/logo-mf-icon.png";
import heroYouthImg from "@/assets/hero-youth-2026.jpg";
import DarkModeToggle from "@/components/DarkModeToggle";
import Footer from "@/components/Footer";
import HeroAlegriaLive from "@/components/landing/HeroAlegriaLive";
import CrisisScienceIntersectionSection from "@/components/wellbeing-science/CrisisScienceIntersectionSection";
import WellbeingScrollStory from "@/components/landing/WellbeingScrollStory";
import CourseStructure from "@/components/landing/CourseStructure";
import UnifiedAcademyShowcase from "@/components/landing/UnifiedAcademyShowcase";
import DynamicsSection from "@/components/landing/DynamicsSection";
import MoodCheckIn from "@/components/landing/MoodCheckIn";
import PricingSection from "@/components/landing/PricingSection";
import FAQSection from "@/components/landing/FAQSection";
import { ProvinhaMethodShowcaseSection } from "@/components/provinha/ProvinhaMethodShowcaseSection";
import { ProvinhaNovidadePopoutModal } from "@/components/provinha/ProvinhaNovidadePopoutModal";

const TRUST_SIGNALS = [
  { icon: BookOpen, label: "Fontes Verificáveis" },
  { icon: GraduationCap, label: "Base Científica" },
  { icon: Heart, label: "Feito para Adolescentes" },
  { icon: Sparkles, label: "Tutora com IA" },
];

const BENEFIT_PILLARS = [
  {
    icon: Brain,
    title: "Autoconhecimento",
    desc: "entenda como sua mente funciona",
    tile: "from-[#059669] to-[#06B6D4] dark:from-[#F59E0B] dark:to-[#EA580C]",
    lightTitle: "text-[#0F766E] dark:text-[#FBBF24]",
    lightBorder: "border-white/75 dark:border-white/15",
  },
  {
    icon: Heart,
    title: "Menos ansiedade",
    desc: "práticas de 60 segundos que acalmam",
    tile: "from-[#E11D48] to-[#F97316] dark:from-[#F59E0B] dark:to-[#EA580C]",
    lightTitle: "text-[#BE123C] dark:text-[#FBBF24]",
    lightBorder: "border-white/75 dark:border-white/15",
  },
  {
    icon: Sparkles,
    title: "AlegrIA",
    desc: "uma tutora com IA que escuta você",
    tile: "from-[#F59E0B] to-[#D97706] dark:from-[#F59E0B] dark:to-[#EA580C]",
    lightTitle: "text-[#B45309] dark:text-[#FBBF24]",
    lightBorder: "border-white/75 dark:border-white/15",
  },
  {
    icon: GraduationCap,
    title: "Base Científica",
    desc: "inspirado em pesquisas de psicologia positiva",
    tile: "from-[#0891B2] to-[#2563EB] dark:from-[#F59E0B] dark:to-[#EA580C]",
    lightTitle: "text-[#0E7490] dark:text-[#FBBF24]",
    lightBorder: "border-white/75 dark:border-white/15",
  },
];

export default function CienciaBemEstarPage() {
  // All 3 apps start cleanly in Sol mode (light theme); user can freely toggle to Lua at any time
  useLayoutEffect(() => {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("mf_theme_v2", "light");
    window.dispatchEvent(new CustomEvent("mf-theme-change", { detail: { dark: false } }));
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#111622] text-[#162033] dark:text-[#F6F2EB] font-ui overflow-x-clip">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 dark:bg-[#111622]/95 backdrop-blur-md border-b border-slate-200/90 dark:border-[#273043]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/"
              className="min-h-[40px] px-2.5 rounded-lg text-xs font-semibold text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white hover:bg-[#EFE7DA] dark:hover:bg-slate-800 inline-flex items-center gap-1.5 transition-colors shrink-0 whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Portal Minha Felicidade</span>
              <span className="sm:hidden">Portal</span>
            </Link>
            <span className="text-[#D9D0C1] dark:text-slate-700" aria-hidden>
              /
            </span>
            <span className="flex items-center gap-2 min-w-0">
              <img src={logoIcon} alt="Minha Felicidade" className="w-6 h-6 object-contain shrink-0" />
              <span className="font-editorial font-semibold text-sm sm:text-base text-[#162033] dark:text-white truncate">
                Ciência do Bem-Estar Educacional
              </span>
            </span>
          </div>

          <nav aria-label="Navegação do programa" className="hidden lg:flex items-center gap-6">
            <a
              href="#modulos"
              className="text-sm font-medium text-[#4A5568] dark:text-slate-300 hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors whitespace-nowrap"
            >
              Módulos
            </a>
            <a
              href="#dinamicas"
              className="text-sm font-medium text-[#4A5568] dark:text-slate-300 hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors whitespace-nowrap"
            >
              Dinâmicas
            </a>
            <a
              href="#academia-felicidade"
              className="text-sm font-semibold text-[#0F766E] dark:text-[#5EEAD4] hover:underline transition-colors whitespace-nowrap"
            >
              Academia da Felicidade
            </a>
            <a
              href="#planos"
              className="text-sm font-medium text-[#4A5568] dark:text-slate-300 hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors whitespace-nowrap"
            >
              Planos
            </a>
            <Link
              to="/ciencia-da-felicidade"
              className="text-sm font-medium text-[#0F766E] dark:text-[#2DD4BF] hover:underline transition-colors whitespace-nowrap"
            >
              Formação Felicidade
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <DarkModeToggle />
            <Link
              to="/module/mentiras"
              className="min-h-[40px] px-4 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#111827] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              Módulo Demo
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* CINEMATIC GOLDEN-HOUR HERO — 100% crisp full-bleed sunset photo with precision top-focused scrims */}
        <section className="relative overflow-hidden bg-[#FAF6EE] dark:bg-[#111318] text-[#162033] dark:text-white">
          {/* Full-bleed youth sunset photograph at full 100% opacity so golden rim light and faces stay crystal clear */}
          <div className="absolute inset-0">
            <img
              src={heroYouthImg}
              alt="Adolescentes sorridentes ao pôr do sol vivenciando a Ciência do Bem-Estar Educacional"
              referrerPolicy="no-referrer"
              loading="eager"
              className="w-full h-full object-cover object-bottom sm:object-[center_72%] opacity-100 brightness-[1.03] contrast-[1.06] saturate-[1.12]"
            />
            {/* Light Mode (Sol): crisp top-only warm ivory fade so the golden sunset & smiling youth remain rich and vivid */}
            <div
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,253,249,0.92)_0%,rgba(253,249,242,0.80)_20%,rgba(252,246,236,0.44)_34%,rgba(252,246,236,0.08)_48%,rgba(255,250,242,0.0)_62%,rgba(255,250,242,0.02)_86%,rgba(255,255,255,0.58)_100%)] dark:hidden"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_46%_30%_at_50%_10%,rgba(245,158,11,0.12),transparent_68%)] pointer-events-none dark:hidden"
              aria-hidden
            />
            {/* Dark Mode (Lua): warm charcoal top fade that clears completely over the golden-hour teens */}
            <div
              className="hidden dark:block absolute inset-0 bg-[linear-gradient(180deg,rgba(15,17,22,0.95)_0%,rgba(17,19,24,0.88)_20%,rgba(20,20,23,0.60)_34%,rgba(22,20,21,0.16)_48%,rgba(22,19,18,0.02)_62%,rgba(22,19,18,0.05)_88%,rgba(17,22,34,0.68)_100%)]"
              aria-hidden
            />
            {/* Subtle warm golden-hour bokeh glow in the upper dark zone (no cold blue/green haze over faces) */}
            <div
              className="hidden dark:block absolute inset-0 bg-[radial-gradient(ellipse_38%_30%_at_16%_24%,rgba(217,119,6,0.18),transparent_72%),radial-gradient(ellipse_34%_26%_at_84%_14%,rgba(234,88,12,0.16),transparent_70%)] pointer-events-none"
              aria-hidden
            />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-20 sm:pb-24 text-center">
            {/* Editorial Kicker (Zero-Pill Discipline) */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-mono text-xs uppercase tracking-[0.15em] text-[#9A3412] dark:text-[#FBBF24] font-bold inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 mb-5"
            >
              <Award className="w-3.5 h-3.5 shrink-0" aria-hidden />
              <span>Psicologia Positiva</span>
              <span aria-hidden>·</span>
              <span>Inspirado no curso mais concorrido da história de Yale</span>
              <span aria-hidden>·</span>
              <span>Comece grátis</span>
            </motion.p>

            {/* Iconic Centered Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="font-editorial text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-tight leading-[1.04] text-[#0F172A] dark:text-white [text-wrap:balance]"
            >
              A Ciência da{" "}
              <span className="bg-gradient-to-r from-[#C2410C] via-[#D97706] to-[#047857] dark:from-[#F59E0B] dark:via-[#FBBF24] dark:to-[#34D399] bg-clip-text text-transparent">
                Felicidade
              </span>
              <span className="block font-editorial font-semibold text-2xl sm:text-3xl lg:text-[2.25rem] text-[#1E293B] dark:text-slate-200/90 mt-2.5">
                ao alcance de cada jovem
              </span>
            </motion.h1>

            {/* Value Proposition Copy */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="mt-6 text-base sm:text-lg text-[#1E293B] dark:text-slate-200 max-w-2xl mx-auto font-medium leading-relaxed"
            >
              Uma iniciativa brasileira independente inspirada em pesquisas acadêmicas de ciência do
              bem-estar (Santos, 2018): 5 módulos curtos, 8 dinâmicas ativas, práticas de 60 segundos
              e a <strong className="font-bold text-[#0F172A] dark:text-white">AlegrIA</strong>,
              uma tutora com inteligência artificial que conversa, acolhe e ajuda cada jovem a lidar
              com a ansiedade e se sentir melhor.{" "}
              <strong className="font-bold text-[#0F172A] dark:text-white">Comece grátis</strong>{" "}
              · planos a partir de R$ 29/mês.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
            >
              <Link
                to="/module/mentiras"
                className="w-full sm:w-auto min-h-[52px] px-7 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D96B16] hover:from-[#D97706] hover:to-[#B8570F] text-white font-bold text-base inline-flex items-center justify-center gap-2 shadow-[0_14px_34px_rgba(217,107,22,0.34)] transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Experimentar Módulo 1 Grátis</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#modulos"
                className="w-full sm:w-auto min-h-[52px] px-7 rounded-2xl bg-white/90 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 backdrop-blur-md border border-slate-300 dark:border-white/20 text-[#0F172A] dark:text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <Brain className="w-4 h-4 text-[#0F766E] dark:text-[#5EEAD4]" />
                <span>Explorar os 5 Módulos</span>
              </a>
            </motion.div>

            {/* Clean Trust Signals Row (Unboxed Typographic Discipline) */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#334155] dark:text-slate-300 font-semibold">
              {TRUST_SIGNALS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <span key={item.label} className="inline-flex items-center gap-1.5">
                    {idx > 0 && (
                      <span aria-hidden className="mr-3.5 text-slate-400 dark:text-slate-600 hidden sm:inline">
                        ·
                      </span>
                    )}
                    <Icon className="w-3.5 h-3.5 text-[#D96B16] dark:text-[#FBBF24]" aria-hidden />
                    <span>{item.label}</span>
                  </span>
                );
              })}
            </div>

            {/* 4 Iconic Translucent Glass Value Cards (Sol = Luminous Frosted White, Lua = Warm Smoked Glass over Sunset) */}
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4 max-w-4xl mx-auto">
              {BENEFIT_PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.22 + index * 0.06, duration: 0.45 }}
                    className={`group rounded-2xl p-4 sm:p-5 text-center bg-white/84 dark:bg-[#191B21]/56 backdrop-blur-md border ${pillar.lightBorder} shadow-[0_14px_34px_-12px_rgba(15,23,42,0.16)] dark:shadow-[0_16px_38px_-12px_rgba(0,0,0,0.48)] hover:-translate-y-1 transition-all duration-300`}
                  >
                    <span className={`w-11 h-11 rounded-xl mx-auto mb-3 bg-gradient-to-br ${pillar.tile} text-white flex items-center justify-center shadow-[0_8px_20px_-4px_rgba(234,88,12,0.45)]`}>
                      <Icon className="w-5 h-5" aria-hidden />
                    </span>
                    <h2 className={`font-editorial text-base sm:text-lg font-bold leading-tight ${pillar.lightTitle}`}>
                      {pillar.title}
                    </h2>
                    <p className="text-xs font-medium text-[#1E293B] dark:text-stone-200/95 leading-snug mt-1.5">
                      {pillar.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Live Gemini AlegrIA Embedded Directly Over Golden-Hour Hero Backdrop */}
            <HeroAlegriaLive />

            {/* Institutional Independence Notice (P0.0) in compact translucent glass so surrounding faces stay bright & unobstructed */}
            <div className="mt-7 max-w-2xl mx-auto rounded-2xl px-5 py-3.5 bg-white/84 dark:bg-[#14161B]/68 backdrop-blur-md border border-white/75 dark:border-white/12 space-y-1.5 shadow-sm">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-[#1E293B] dark:text-stone-200 font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" />
                  Sem cartão de crédito
                </span>
                <span aria-hidden className="text-slate-400 dark:text-white/30">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" />
                  LGPD Art. 14 para Escolas
                </span>
                <span aria-hidden className="text-slate-400 dark:text-white/30">
                  ·
                </span>
                <Link
                  to="/escolas"
                  className="inline-flex items-center gap-1 text-[#0F766E] dark:text-[#FBBF24] hover:underline font-bold"
                >
                  <Compass className="w-3.5 h-3.5" /> Portal para Escolas
                </Link>
              </div>
              <p className="text-[11px] text-[#334155] dark:text-stone-300 leading-relaxed font-medium">
                Plataforma brasileira independente desenvolvida pelo Instituto Felicidade para Todos.
                Não é afiliada, patrocinada, certificada, licenciada ou endossada por Yale University
                ou Coursera.
              </p>
            </div>

            <div className="mt-5 flex justify-center">
              <a
                href="#modulos"
                aria-label="Rolar para os 5 Módulos do Curso"
                className="w-10 h-10 rounded-full bg-white/85 dark:bg-[#181A20]/65 backdrop-blur-md border border-white/80 dark:border-white/15 flex items-center justify-center text-[#0F172A] dark:text-stone-200 hover:border-[#F59E0B] shadow-sm transition-colors"
              >
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Optimistic Crisis-to-Science Gamified Intersection + 3 Instructional Graphic Modals */}
        <CrisisScienceIntersectionSection />

        {/* Scroll Story */}
        <WellbeingScrollStory />

        {/* 5 Modules Structure */}
        <div id="modulos">
          <CourseStructure />
        </div>

        {/* Provinha da Alegria 2.0 — Diplominha Guilloché Ao Vivo, Roleta do Impacto & Marketing 3.0 */}
        <ProvinhaMethodShowcaseSection />

        {/* Unified Ecosystem: Academia da Felicidade (13 Practical Tools + 8 GameLabs + Arena PERMA+V & 45 TEDs + Ethical Passport) */}
        <UnifiedAcademyShowcase />

        {/* 8 Active Learning Dynamics */}
        <div id="dinamicas">
          <DynamicsSection />
        </div>

        {/* Interactive Mood Check-In */}
        <MoodCheckIn />

        {/* Plans */}
        <div id="planos">
          <PricingSection />
        </div>

        {/* FAQ */}
        <FAQSection />
      </main>

      <ProvinhaNovidadePopoutModal
        autoOpenDelayMs={0}
        sessionKey="ift_provinha_novidade_ciencia_v2"
      />
      <Footer />
    </div>
  );
}
