import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Database,
  Eye,
  ExternalLink,
  Heart,
  HeartHandshake,
  Instagram,
  Landmark,
  Lock,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import InstituteLogo from "@/components/InstituteLogo";
import { INSTITUTE_BRAND } from "@/lib/perma-assessment";
import { useOptionalDemoSandbox } from "@/demo/demo-sandbox-core";
import { EducatorStudioFooterTrigger } from "@/components/estudio-educador/EducatorStudioGateModal";
import { PartnerEducationModal } from "@/components/provinha/PartnerEducationModal";

const MENSURAR_EDUCAR_LINKS = [
  { to: "/provinha-da-alegria", label: "Provinha da Alegria (40 módulos)" },
  { to: "/ciencia-do-bem-estar", label: "Ciência do Bem-Estar (Jovens)" },
  { to: "/ciencia-da-felicidade", label: "Formação Ciência da Felicidade (7 Eixos)" },
  { to: "/estudio-educador-ia", label: "Estúdio Educador com IA" },
  { to: "/perma", label: "Diagnósticos de Bem-Estar (FIB-T · PERMA · COPSOQ · VIA)" },
] as const;

const TRANSFORMAR_LINKS = [
  { to: "/escolas#cenarios", label: "Proposta 5 Escolas Piloto 2027" },
  { to: "/playbook-nr1", label: "NR-1 · Riscos Psicossociais & Bem-Estar" },
  { to: "/cidade-feliz-studio", label: "Cidades & Governo · Desenvolvimento Sustentável" },
  { to: "/brasilia", label: "Brasília Cidade Feliz" },
  { to: "/familia", label: "Portal de Acolhimento da Família" },
] as const;

const LAB_COMUNIDADE_LINKS = [
  { to: "/mural-gentilezas", label: "Mural de Gentilezas (Kudos)" },
  { to: "/academia-felicidade", label: "Academia da Felicidade" },
  { to: "/alegria", label: "Sra. AlegrIA · Guia Científica" },
  { to: "/simulator", label: "Simulador & Dinâmicas" },
  { to: "/artigos-interativos", label: "Artigos Científicos Interativos" },
] as const;

const INSTITUTO_LINKS = [
  { to: "/proposito-metodologico#sobre-nos", label: "Sobre Nós, Números & Redes" },
  { to: "/proposito-metodologico", label: "Manifesto & Princípios Científicos" },
  { to: "/governanca-matriz", label: "Matriz Científica & LGPD" },
  { to: "/auditoria-saas", label: "Transparência & Auditoria" },
  { to: "/auth", label: "Acessar Minha Conta" },
] as const;

export default function Footer() {
  const demoSandbox = useOptionalDemoSandbox();
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${INSTITUTE_BRAND.whatsappNumber}?text=${encodeURIComponent(
    "Olá equipe do Instituto Felicidade para Todos! Gostaria de conversar sobre os programas do portal Minha Felicidade.",
  )}`;

  return (
    <footer
      data-testid="ecosystem-unicorn-footer"
      className="bg-[#FFFDF9] dark:bg-[#111622] text-[#162033] dark:text-[#F6F2EB] border-t border-[#E6DEC9] dark:border-[#273043] relative overflow-hidden"
      role="contentinfo"
    >
      {/* Filete Prisma Solar Superior */}
      <div
        className="h-1 w-full"
        style={{
          background:
            "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 28%, #FFBD0C 54%, #FEA917 76%, #D71765 100%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
        {/* Faixa Superior de Marca, Propósito & Ações Diretas */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10 pb-10 border-b border-[#EAE2D0] dark:border-[#273043]">
          <div className="space-y-3 lg:flex-1 lg:min-w-[300px] max-w-xl">
            <Link
              to="/"
              aria-label={INSTITUTE_BRAND.name}
              className="inline-flex items-center"
            >
              <InstituteLogo size="lg" />
            </Link>
            <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
              {INSTITUTE_BRAND.mission} — democratizando a Ciência da Felicidade com rigor
              científico, proteção LGPD Art. 14 e tecnologia social até alcançarmos gratuidade total.
            </p>
          </div>

          <div className="flex flex-wrap items-center lg:justify-end gap-2.5 lg:max-w-[540px]">
            <Link
              to="/mural-gentilezas"
              data-testid="footer-kudos-mural-cta"
              className="min-h-[44px] px-4 rounded-xl bg-[#D71765] hover:bg-[#B81356] text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-sm transition-colors whitespace-nowrap"
            >
              <Heart className="w-4 h-4 fill-white/25" aria-hidden="true" />
              <span>Mural de Gentilezas (Kudos)</span>
            </Link>

            <button
              type="button"
              data-testid="footer-partner-btn"
              onClick={() => setPartnerModalOpen(true)}
              className="min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-[#0B6E75] via-[#009BB5] to-[#D71765] hover:opacity-95 text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-sm transition-opacity whitespace-nowrap cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4" aria-hidden="true" />
              <span>Quero ser Parceiro da Educação</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold inline-flex items-center gap-2 shadow-xs transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>

            <a
              href={INSTITUTE_BRAND.website}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#1B2233] border border-[#E4DDD0] dark:border-slate-700 hover:border-[#0B6E75] text-xs font-semibold text-[#162033] dark:text-slate-100 inline-flex items-center gap-1.5 transition-colors"
              aria-label="Site oficial do Instituto Felicidade para Todos"
            >
              <span>{INSTITUTE_BRAND.websiteDisplay}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
            </a>

            <a
              href={INSTITUTE_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#1B2233] border border-[#E4DDD0] dark:border-slate-700 hover:border-[#D71765] text-xs font-semibold text-[#162033] dark:text-slate-100 inline-flex items-center gap-1.5 transition-colors"
              aria-label="Instagram oficial do Instituto Felicidade para Todos"
            >
              <Instagram className="w-3.5 h-3.5 text-[#D71765] dark:text-[#F472B6]" aria-hidden="true" />
              <span>{INSTITUTE_BRAND.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* Grid Editorial 4 Colunas Organizadas pelo Ciclo do Ecossistema + Sede Brasília */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="font-mono font-extrabold text-[11px] uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00C2CB]" aria-hidden="true" />
              <span>Mensurar &amp; Educar</span>
            </h4>
            <ul className="space-y-2.5">
              {MENSURAR_EDUCAR_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-[#4A5568] dark:text-slate-300 hover:text-[#0B6E75] dark:hover:text-[#2DD4BF] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="font-mono font-extrabold text-[11px] uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FFBD0C]" aria-hidden="true" />
              <span>Transformar Ecossistemas</span>
            </h4>
            <ul className="space-y-2.5">
              {TRANSFORMAR_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-[#4A5568] dark:text-slate-300 hover:text-[#0B6E75] dark:hover:text-[#2DD4BF] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="font-mono font-extrabold text-[11px] uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D71765]" aria-hidden="true" />
              <span>Lab &amp; Comunidade</span>
            </h4>
            <ul className="space-y-2.5">
              {LAB_COMUNIDADE_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-[#4A5568] dark:text-slate-300 hover:text-[#0B6E75] dark:hover:text-[#2DD4BF] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="font-mono font-extrabold text-[11px] uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#4EAD2B]" aria-hidden="true" />
              <span>O Instituto</span>
            </h4>
            <ul className="space-y-2.5">
              {INSTITUTO_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-[#4A5568] dark:text-slate-300 hover:text-[#0B6E75] dark:hover:text-[#2DD4BF] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="font-mono font-extrabold text-[11px] uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
              Sede &amp; Contato
            </h4>
            <address className="space-y-1.5 text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 not-italic leading-relaxed">
              <p className="font-semibold text-[#162033] dark:text-white">Impact HUB Brasília</p>
              <p>SGAN 601, Lote H — Edifício Íon</p>
              <p>Ala Amarela · Asa Norte</p>
              <p>Brasília/DF — Brasil</p>
              <p className="pt-2 font-mono text-xs tabular-nums">
                WhatsApp: {INSTITUTE_BRAND.whatsappDisplay}
              </p>
              <p className="font-mono text-xs tabular-nums">Fixo: (61) 3550-8779</p>
            </address>
          </div>
        </div>

        {/* Barra de Portais Técnicos & Governança (Organizada e Limpa) */}
        <div className="rounded-2xl border border-[#EAE2D0] dark:border-slate-800 bg-[#FAF6EC]/80 dark:bg-slate-900/60 p-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#5B6475] dark:text-slate-400">
            Ambientes Institucionais, Demonstrações &amp; Governança
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            {demoSandbox ? (
              <button
                type="button"
                onClick={demoSandbox.openGateModal}
                className="min-h-[36px] px-3 rounded-xl bg-white dark:bg-[#1B2233] border border-[#0B6E75]/35 text-[#0B6E75] dark:text-[#2DD4BF] hover:bg-[#0B6E75] hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Dashboards Demo</span>
              </button>
            ) : (
              <Link
                to="/demonstracao"
                className="min-h-[36px] px-3 rounded-xl bg-white dark:bg-[#1B2233] border border-[#0B6E75]/35 text-[#0B6E75] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Dashboards Demo</span>
              </Link>
            )}

            <Link
              to="/cidade-feliz-studio"
              data-testid="footer-city-studio-cta"
              className="min-h-[36px] px-3 rounded-xl bg-[#0B6E75] hover:bg-[#095A60] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Landmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cidades &amp; Governo</span>
            </Link>

            <EducatorStudioFooterTrigger variant="button" />

            <Link
              to="/governanca-matriz"
              data-testid="footer-governance-matrix-cta"
              className="min-h-[36px] px-3 rounded-xl bg-white dark:bg-[#1B2233] border border-[#D8CEB8] dark:border-slate-700 text-[#162033] dark:text-slate-100 hover:border-[#0B6E75] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Lock className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
              <span>Governança &amp; Matriz</span>
            </Link>

            <Link
              to="/admin/leads"
              className="min-h-[36px] px-3 rounded-xl bg-white dark:bg-[#1B2233] border border-[#D8CEB8] dark:border-slate-700 text-[#162033] dark:text-slate-100 hover:border-[#D71765] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Database className="w-3.5 h-3.5 text-[#D71765]" aria-hidden="true" />
              <span>Central de Leads</span>
            </Link>
          </div>
        </div>

        {/* Rodapé Legal & Direitos */}
        <div className="space-y-3 pt-2">
          <p className="text-[11px] text-[#64748B] dark:text-slate-400 leading-relaxed max-w-4xl">
            Plataforma independente desenvolvida pelo {INSTITUTE_BRAND.name}. Não é afiliada,
            patrocinada, certificada, licenciada ou endossada por Yale University, Coursera, TED,
            YouTube ou outras instituições eventualmente mencionadas. Marcas e conteúdos de terceiros
            pertencem aos seus respectivos titulares.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4A5568] dark:text-slate-400">
            <p className="flex items-center gap-1">
              © 2026 {INSTITUTE_BRAND.name}. Feito com{" "}
              <Heart className="w-3.5 h-3.5 text-[#D71765] fill-[#D71765]" aria-hidden="true" /> para
              escolas, jovens, famílias e comunidades.
            </p>
            <Link
              to="/auth"
              className="inline-flex items-center gap-1.5 hover:text-[#0B6E75] transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#0B6E75]" aria-hidden="true" />
              <span>Acesso institucional protegido · LGPD Art. 14</span>
            </Link>
          </div>
        </div>
      </div>

      <PartnerEducationModal
        open={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
        sourcePage={typeof window !== "undefined" ? window.location.pathname : "/"}
      />
    </footer>
  );
}
