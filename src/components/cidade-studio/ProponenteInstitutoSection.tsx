import { useState } from "react";
import {
  ExternalLink,
  HelpCircle,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import InstituteLogo from "@/components/InstituteLogo";
import LuminousInnovationGrid from "@/components/cidade-studio/LuminousInnovationGrid";
import type { WhiteLabelPalette } from "@/lib/cidade-studio/brandChameleonEngine";
import { INSTITUTE_BRAND } from "@/lib/perma-assessment";

interface ProponenteInstitutoSectionProps {
  palette: WhiteLabelPalette;
  isDark: boolean;
}

const FPT_IMPACT_METRICS = [
  {
    value: "110.000+",
    title: "Pessoas pesquisadas",
    detail: "Recorde mundial FIB",
  },
  {
    value: "219+",
    title: "Municípios mapeados",
    detail: "Pesquisa FIB aplicada",
  },
  {
    value: "700+",
    title: "Organizações",
    detail: "Já confiaram na FPT",
  },
  {
    value: "1.300+",
    title: "Projetos ODS",
    detail: "Agenda 2030",
  },
] as const;

const OFFICIAL_LIGHT_LOGO =
  "https://felicidadeparatodos.com.br/assets/logo-full-BcruAUmu.png";
const OFFICIAL_DARK_LOGO =
  "https://felicidadeparatodos.com.br/assets/logo-horizontal-DkxgTxXi.png";

/**
 * Camada Institucional do Proponente — Instituto Felicidade para Todos
 * Prova social real, Recorde Mundial de Aplicação FIB e canais diretos oficiais.
 */
export default function ProponenteInstitutoSection({
  palette,
  isDark,
}: ProponenteInstitutoSectionProps) {
  const [lightLogoFailed, setLightLogoFailed] = useState(false);
  const [darkLogoFailed, setDarkLogoFailed] = useState(false);
  const [showFibTip, setShowFibTip] = useState(false);

  const logoFailed = isDark ? darkLogoFailed : lightLogoFailed;
  const activeLogoSrc = isDark ? OFFICIAL_DARK_LOGO : OFFICIAL_LIGHT_LOGO;

  const accentColor = isDark ? palette.primaryBright : palette.textOnLight;
  const whatsappUrl = `https://wa.me/${INSTITUTE_BRAND.whatsappNumber}?text=${encodeURIComponent(
    "Olá equipe do Instituto Felicidade para Todos! Gostaria de conversar sobre a implantação do modelo White-Label Cidade Feliz / NR-1.",
  )}`;

  return (
    <section
      id="proponente-instituto"
      data-testid="proponente-instituto-section"
      className={`relative scroll-mt-20 overflow-hidden border-t transition-colors duration-300 ${
        isDark
          ? "border-white/10 bg-[#090E18]"
          : "border-slate-200/90 bg-[#F8FAFC]"
      }`}
    >
      <LuminousInnovationGrid palette={palette} isDark={isDark} variant="section" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
        <div
          className={`rounded-3xl border p-6 sm:p-10 transition-colors duration-300 ${
            isDark
              ? "border-white/10 bg-[#0D1422]/92"
              : "border-slate-200/90 bg-white/95 shadow-[0_18px_48px_-28px_rgba(15,23,42,0.16)]"
          }`}
        >
          {/* Topo: Identidade oficial do Proponente + Recorde Mundial FIB */}
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b ${
              isDark ? "border-white/10" : "border-slate-200/80"
            }`}
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span style={{ color: accentColor }}>
                  05. Proponente Oficial · Recorde Mundial de Aplicação FIB
                </span>
                <button
                  type="button"
                  onClick={() => setShowFibTip((v) => !v)}
                  aria-expanded={showFibTip}
                  className={`inline-flex items-center gap-1 text-[11px] font-medium underline underline-offset-2 cursor-pointer ${
                    isDark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>O que é FIB?</span>
                </button>
              </div>

              {showFibTip && (
                <p
                  role="note"
                  className={`text-xs leading-relaxed rounded-xl border p-3.5 ${
                    isDark
                      ? "bg-[#070B12] border-white/10 text-slate-300"
                      : "bg-slate-50 border-slate-200 text-slate-700"
                  }`}
                >
                  <strong>FIB (Felicidade Interna Bruta)</strong> é uma metodologia científica
                  reconhecida pela ONU para medir o bem-estar social, educacional, ambiental e
                  organizacional de cidades e instituições para além do PIB.
                </p>
              )}

              {/* Logomarca Oficial adaptada ao tema (claro vs escuro) com fallback local resiliente */}
              <div className="pt-1">
                {!logoFailed ? (
                  <div
                    className={`inline-flex items-center rounded-2xl px-4 py-2.5 border transition-colors ${
                      isDark
                        ? "bg-[#070B12] border-white/15"
                        : "bg-white border-slate-200/90 shadow-xs"
                    }`}
                  >
                    <img
                      key={activeLogoSrc}
                      src={activeLogoSrc}
                      alt="Logomarca oficial do Instituto Felicidade para Todos"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        isDark ? setDarkLogoFailed(true) : setLightLogoFailed(true)
                      }
                      className="h-11 sm:h-13 w-auto object-contain"
                    />
                  </div>
                ) : (
                  <InstituteLogo variant={isDark ? "dark" : "light"} size="lg" />
                )}
              </div>

              <h2
                className={`text-2xl sm:text-4xl font-bold tracking-tight [text-wrap:balance] ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                Instituto Felicidade para Todos
              </h2>

              <p
                className={`text-sm sm:text-base leading-relaxed max-w-2xl ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                Organização de impacto social com a missão de ativar e animar ecossistemas
                sustentáveis de felicidade humana, socioambiental e organizacional.
              </p>
            </div>

            {/* Bloco de Contato Direto e Credenciais em Brasília */}
            <div
              className={`lg:col-span-5 rounded-2xl border p-5 sm:p-6 space-y-4 ${
                isDark
                  ? "border-white/10 bg-[#080D17]"
                  : "border-slate-200/90 bg-[#FAF9F6]"
              }`}
            >
              <p
                className={`text-xs font-semibold ${
                  isDark ? "text-slate-200" : "text-slate-900"
                }`}
              >
                Atendimento a Prefeituras, Secretarias e Empresas
              </p>

              <div className="space-y-2.5 text-xs sm:text-sm">
                <p
                  className={`flex items-start gap-2.5 leading-relaxed ${
                    isDark ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  <MapPin
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: accentColor }}
                    aria-hidden="true"
                  />
                  <span>
                    Impact HUB Brasília — SGAN 601, Lote H, Ed. Íon, Ala Amarela, Asa Norte,
                    Brasília/DF
                  </span>
                </p>

                <p
                  className={`flex items-center gap-2.5 font-mono tabular-nums ${
                    isDark ? "text-slate-200" : "text-slate-800"
                  }`}
                >
                  <Phone
                    className="w-4 h-4 shrink-0"
                    style={{ color: accentColor }}
                    aria-hidden="true"
                  />
                  <span>(61) 3550-8779</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="fpt-whatsapp-cta"
                  className="min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-opacity hover:opacity-90 whitespace-nowrap"
                  style={{
                    backgroundColor: palette.primary,
                    color: palette.primaryInk,
                  }}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Quero conversar com a equipe</span>
                </a>

                <a
                  href="https://felicidadeparatodos.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    isDark
                      ? "border-white/15 bg-white/[0.04] text-slate-200 hover:border-white/35 hover:text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950"
                  }`}
                >
                  <span>Site</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <a
                  href="https://www.instagram.com/felicidadeparatodosbr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    isDark
                      ? "border-white/15 bg-white/[0.04] text-slate-200 hover:border-white/35 hover:text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950"
                  }`}
                >
                  <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>@felicidadeparatodosbr</span>
                </a>
              </div>
            </div>
          </div>

          {/* Impacto em Números (4 métricas oficiais em numerais tabulares) */}
          <div className="pt-8">
            <p
              className={`text-xs font-semibold mb-4 ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Impacto em números · Histórico comprovado no Brasil
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {FPT_IMPACT_METRICS.map((item) => (
                <div
                  key={item.title}
                  className={`rounded-2xl border p-5 transition-colors duration-200 ${
                    isDark
                      ? "border-white/10 bg-[#080D17]"
                      : "border-slate-200/80 bg-[#FAF9F6]"
                  }`}
                >
                  <p
                    className="text-3xl sm:text-4xl font-extrabold font-mono tabular-nums tracking-tight"
                    style={{ color: accentColor }}
                  >
                    {item.value}
                  </p>
                  <p
                    className={`mt-2 text-sm font-bold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`mt-0.5 text-xs ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
