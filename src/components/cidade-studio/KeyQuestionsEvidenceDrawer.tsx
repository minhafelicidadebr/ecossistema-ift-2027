import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, MapPin } from "lucide-react";
import {
  KEY_NEURO_QUESTIONS,
  type WhiteLabelPalette,
} from "@/lib/cidade-studio/brandChameleonEngine";
import type { LocalDiagnosticPayload } from "@/lib/cidade-studio/whiteLabelPdfExporter";

interface KeyQuestionsEvidenceDrawerProps {
  palette: WhiteLabelPalette;
  isDark: boolean;
  cityLabel: string;
  diagnostic: LocalDiagnosticPayload | null;
}

/**
 * Abas Interativas de Perguntas-Chave (Ciência da Aprendizagem & Evidência Escolar)
 * Modo Claro Luminoso (padrão) e Modo Escuro com contraste WCAG AA/AAA.
 */
export default function KeyQuestionsEvidenceDrawer({
  palette,
  isDark,
  cityLabel,
  diagnostic,
}: KeyQuestionsEvidenceDrawerProps) {
  const [activeId, setActiveId] = useState<string>(KEY_NEURO_QUESTIONS[0].id);
  const current =
    KEY_NEURO_QUESTIONS.find((q) => q.id === activeId) ?? KEY_NEURO_QUESTIONS[0];
  const accentColor = isDark ? palette.primaryBright : palette.textOnLight;

  return (
    <section
      id="perguntas-chave"
      data-testid="key-questions-section"
      className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
    >
      <div className="max-w-3xl mb-10">
        <p
          className="text-xs font-semibold tracking-wide mb-2.5 transition-colors duration-300"
          style={{ color: accentColor }}
        >
          02. Ciência da Aprendizagem & Evidência Escolar
        </p>
        <h2
          className={`text-2xl sm:text-4xl font-bold tracking-tight [text-wrap:balance] ${
            isDark ? "text-white" : "text-slate-950"
          }`}
        >
          Respostas diretas para Prefeitos, Diretores Escolares e Lideranças de RH
        </h2>
        <p
          className={`mt-3 text-sm sm:text-base leading-relaxed ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          Clique em uma pergunta-chave abaixo para abrir o painel de evidências científicas e o
          recorte territorial aplicado à realidade de {cityLabel}.
        </p>
      </div>

      {/* Controles segmentados de perguntas-chave */}
      <div
        role="tablist"
        aria-label="Perguntas-chave sobre saúde mental e neuroaprendizagem"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6"
      >
        {KEY_NEURO_QUESTIONS.map((item) => {
          const isActive = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-testid={`question-tab-${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={`min-h-[48px] px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all duration-200 border cursor-pointer ${
                isActive
                  ? "shadow-sm"
                  : isDark
                    ? "bg-[#0F1726]/80 border-white/10 text-slate-300 hover:border-white/25 hover:text-white"
                    : "bg-white border-slate-200/90 text-slate-700 hover:border-slate-400 hover:text-slate-950"
              }`}
              style={
                isActive
                  ? {
                      backgroundColor: palette.primary,
                      color: palette.primaryInk,
                      borderColor: palette.primary,
                    }
                  : undefined
              }
            >
              <span className="block truncate">{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Painel expansivo de evidências + recorte local */}
      <div
        role="tabpanel"
        data-testid="key-question-drawer-panel"
        className={`rounded-2xl border p-6 sm:p-8 transition-colors duration-300 ${
          isDark
            ? "border-white/10 bg-[#0D1422]/92 backdrop-blur-md"
            : "border-slate-200/90 bg-white shadow-[0_14px_38px_-24px_rgba(15,23,42,0.14)]"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Coluna principal da resposta */}
          <div className="lg:col-span-7 space-y-5">
            <div
              className={`text-xs font-medium ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              <span>{current.question}</span>
            </div>

            <h3
              className={`text-xl sm:text-2xl font-bold leading-snug [text-wrap:balance] ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              {current.headline}
            </h3>

            <div
              className={`rounded-xl border p-4 ${
                isDark
                  ? "border-white/10 bg-white/[0.03]"
                  : "border-slate-200/80 bg-[#FAF9F6]"
              }`}
            >
              <div
                className={`flex items-center gap-2 text-xs font-semibold mb-1.5 ${
                  isDark ? "text-slate-200" : "text-slate-900"
                }`}
              >
                <BookOpen
                  className="w-4 h-4 shrink-0"
                  style={{ color: accentColor }}
                  aria-hidden="true"
                />
                <span>Princípio de Neuroaprendizagem</span>
              </div>
              <p
                className={`text-sm leading-relaxed ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {current.neuroInsight}
              </p>
            </div>

            <ul className="space-y-3">
              {current.actionPoints.map((point) => (
                <li
                  key={point}
                  className={`flex items-start gap-3 text-sm ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  <CheckCircle2
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={{ color: accentColor }}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                to={current.appRoute}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-90 whitespace-nowrap"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.primaryInk,
                }}
              >
                <span>{current.appRouteLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Coluna lateral: Números verificados + Recorte Local */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-3">
              {current.stats.map((st) => (
                <div
                  key={st.label}
                  className={`rounded-xl border p-4 ${
                    isDark
                      ? "border-white/10 bg-[#090F1A]"
                      : "border-slate-200/80 bg-[#FAF9F6]"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span
                      className="text-2xl font-bold font-mono tabular-nums"
                      style={{ color: accentColor }}
                    >
                      {st.value}
                    </span>
                    <span
                      className={`text-[11px] font-medium text-right ${
                        isDark ? "text-slate-500" : "text-slate-500"
                      }`}
                    >
                      {st.source}
                    </span>
                  </div>
                  <p
                    className={`mt-1.5 text-xs sm:text-sm leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {st.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Recorte Local dinâmico conectado à Skill Territorial */}
            <div
              className="rounded-xl border p-4 transition-colors duration-300"
              style={{
                borderColor: isDark ? `${palette.primaryBright}44` : `${palette.primary}35`,
                backgroundColor: isDark ? `${palette.primary}18` : palette.primarySoftBg,
              }}
            >
              <div
                className={`flex items-center gap-2 text-xs font-semibold mb-1.5 ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                <MapPin
                  className="w-4 h-4 shrink-0"
                  style={{ color: accentColor }}
                  aria-hidden="true"
                />
                <span>
                  Recorte Local · {diagnostic ? diagnostic.locationLabel : cityLabel}
                </span>
              </div>
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isDark ? "text-slate-200" : "text-slate-700"
                }`}
              >
                {diagnostic
                  ? activeId === "prefeitura-nr1"
                    ? diagnostic.workplaceAbsenteeismNote
                    : diagnostic.schoolUrgencyBrief
                  : `Execute o Diagnóstico Científico Territorial abaixo para cruzar fontes públicas oficiais de ${cityLabel} com o mapa de intervenções escolares e corporativas (NR-1).`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
