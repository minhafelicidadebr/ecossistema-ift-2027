import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import educationYouthImg from "@/assets/images/brasilia_education_youth_1796165460787.jpg";
import {
  FPT_METHOD_STAGES,
  MEASUREMENT_TOOLS,
  buildImplementationGuide,
  type BrasiliaSectorId,
  type CitizenAgeTrack,
  type FptMethodStageId,
} from "@/lib/brasilia/brasiliaData";
import type { PersonaKnowledgeBlueprint } from "@/lib/brasilia/brasiliaKnowledgeEngine";
import type { SectorNeuromarketingNarrative } from "@/lib/brasilia/neuromarketingCopySkill";

interface BrasiliaFptMethodSectionProps {
  sectorId: BrasiliaSectorId;
  ageTrack: CitizenAgeTrack;
  raId: string;
  blueprint: PersonaKnowledgeBlueprint;
  narrative: SectorNeuromarketingNarrative;
  isDark: boolean;
}

export default function BrasiliaFptMethodSection({
  sectorId,
  ageTrack,
  raId,
  blueprint,
  narrative,
  isDark,
}: BrasiliaFptMethodSectionProps) {
  const [activeStage, setActiveStage] = useState<FptMethodStageId>("mensurar");
  const [eduImgFailed, setEduImgFailed] = useState(false);

  const guide = buildImplementationGuide(sectorId, raId, ageTrack);
  const currentBridge = narrative.methodBridges[activeStage];

  // Strict KM-Engine 2.0 scoping: show ONLY measurement tools relevant to this persona
  const personaMeasurementTools = blueprint.allowedMeasurementToolIds
    .map((id) => MEASUREMENT_TOOLS.find((t) => t.id === id))
    .filter((t): t is (typeof MEASUREMENT_TOOLS)[number] => Boolean(t));

  return (
    <section
      id="metodo-fpt"
      data-testid="brasilia-fpt-method-section"
      className={`scroll-mt-20 border-t transition-colors duration-300 ${
        isDark
          ? "border-white/10 bg-[#0A101C] text-slate-100"
          : "border-slate-200/90 bg-white text-slate-900"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p
            className={`text-xs font-semibold ${
              isDark ? "text-amber-300" : "text-sky-800"
            }`}
          >
            01. Método Oficial · Instituto Felicidade para Todos · {blueprint.personaBadgeLabel}
          </p>
          <h2
            className={`mt-2 text-2xl sm:text-4xl font-bold tracking-tight [text-wrap:balance] ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            {blueprint.methodSectionTitle}
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base leading-relaxed ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {blueprint.methodSectionSubtitle}
          </p>
        </div>

        {/* Interactive 4-Stage Segmented Stepper */}
        <div
          role="tablist"
          aria-label="Etapas do método Mensurar, Educar, Transformar e Evoluir"
          className={`mt-8 grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 rounded-2xl border ${
            isDark
              ? "bg-[#060A12] border-white/10"
              : "bg-slate-100/90 border-slate-200/90"
          }`}
        >
          {FPT_METHOD_STAGES.map((stage) => {
            const isActive = activeStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`fpt-stage-tab-${stage.id}`}
                onClick={() => setActiveStage(stage.id)}
                className={`min-h-[54px] text-left rounded-xl px-4 py-3 transition-all cursor-pointer ${
                  isActive
                    ? isDark
                      ? "bg-[#111B2E] text-white shadow-sm border border-amber-400/50"
                      : "bg-white text-slate-950 shadow-sm border border-slate-200"
                    : isDark
                      ? "text-slate-300 hover:text-white border border-transparent"
                      : "text-slate-600 hover:text-slate-950 border border-transparent"
                }`}
              >
                <span
                  className={`block text-xs font-mono tabular-nums font-semibold ${
                    isActive
                      ? isDark
                        ? "text-amber-300"
                        : "text-sky-700"
                      : isDark
                        ? "text-slate-400"
                        : "text-slate-500"
                  }`}
                >
                  {stage.stepNumber}. {stage.title}
                </span>
                <span
                  className={`block text-xs mt-0.5 truncate ${
                    isActive
                      ? isDark
                        ? "text-slate-200"
                        : "text-slate-700"
                      : isDark
                        ? "text-slate-400"
                        : "text-slate-500"
                  }`}
                >
                  {stage.verb}
                </span>
              </button>
            );
          })}
        </div>

        {/* Neuromarketing Narrative Bridge for the Active Stage */}
        <div
          className={`mt-8 rounded-2xl border p-6 sm:p-8 ${
            isDark
              ? "bg-[#0E1626] border-white/10"
              : "bg-[#F8FAFC] border-slate-200/90"
          }`}
        >
          <p
            className={`text-xs font-semibold ${
              isDark ? "text-amber-300" : "text-sky-800"
            }`}
          >
            {currentBridge.eyebrow}
          </p>
          <h3
            className={`mt-2 text-xl sm:text-2xl font-bold tracking-tight [text-wrap:balance] ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            {currentBridge.headline}
          </h3>
          <p
            className={`mt-2 text-sm sm:text-base leading-relaxed max-w-3xl ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {currentBridge.subcopy}
          </p>

          {/* STAGE 1: MENSURAR (Strictly Scoped Persona Measurement Tools + Empathic Neurolearning CTA Cue) */}
          {activeStage === "mensurar" && (
            <div
              data-testid="fpt-panel-mensurar"
              className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {personaMeasurementTools.map((tool, index) => {
                const empathic = blueprint.measurementEmpathicGuides[tool.id];
                return (
                  <article
                    key={tool.id}
                    data-testid={`measurement-tool-card-${tool.id}`}
                    className={`rounded-2xl border border-b-[3px] ${
                      index === 0 ? "border-b-[#0284C7]" : "border-b-[#F59E0B]"
                    } p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ${
                      index === 0
                        ? isDark
                          ? "border-amber-400/45 bg-[#09101D]"
                          : "border-slate-200/90 bg-white"
                        : isDark
                          ? "border-white/15 bg-[#09101D]"
                          : "border-slate-200/90 bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span
                          className={`font-mono tabular-nums font-semibold ${
                            isDark ? "text-amber-300" : "text-sky-800"
                          }`}
                        >
                          Passo {index + 1} · {tool.shortTag}
                        </span>
                        <span
                          className={`font-semibold ${
                            isDark ? "text-emerald-300" : "text-emerald-700"
                          }`}
                        >
                          {index === 0 ? "Comece por aqui" : "Complemento essencial"}
                        </span>
                      </div>

                      <h4
                        className={`mt-2 text-lg sm:text-xl font-bold leading-snug ${
                          isDark ? "text-white" : "text-slate-950"
                        }`}
                      >
                        {tool.name}
                      </h4>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        {tool.scope}
                      </p>

                      {/* Neurolearning Self-Conversion Micro-Cue ("Por que isso importa agora") */}
                      {empathic && (
                        <div
                          className={`mt-4 rounded-xl border p-3.5 space-y-1.5 ${
                            isDark
                              ? "border-white/10 bg-[#0E1729]"
                              : "border-sky-100 bg-sky-50/70"
                          }`}
                        >
                          <p
                            className={`text-xs font-semibold flex items-center gap-1.5 ${
                              isDark ? "text-amber-300" : "text-sky-900"
                            }`}
                          >
                            <Lightbulb className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Por que fazer este passo agora?</span>
                          </p>
                          <p
                            className={`text-xs leading-relaxed ${
                              isDark ? "text-slate-200" : "text-slate-700"
                            }`}
                          >
                            {empathic.whyItMatters}
                          </p>
                          <p
                            className={`text-[11px] font-medium ${
                              isDark ? "text-emerald-300" : "text-emerald-800"
                            }`}
                          >
                            Na prática: {empathic.immediateGain}
                          </p>
                        </div>
                      )}
                    </div>

                    <div
                      className={`mt-5 pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
                        isDark ? "border-white/10" : "border-slate-200/80"
                      }`}
                    >
                      <span
                        className={`text-xs ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {empathic?.effortCue || tool.duration}
                      </span>

                      <div className="flex items-center gap-3">
                        {tool.route.startsWith("#") ? (
                          <a
                            href={tool.route}
                            className="min-h-[40px] px-4 py-2 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                          >
                            <span>{tool.ctaLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={tool.route}
                            className="min-h-[40px] px-4 py-2 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                          >
                            <span>{tool.ctaLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        )}

                        {tool.externalUrl && (
                          <a
                            href={tool.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`text-xs font-medium inline-flex items-center gap-1 ${
                              isDark
                                ? "text-slate-300 hover:text-white"
                                : "text-slate-600 hover:text-slate-950"
                            }`}
                          >
                            <span>Site oficial</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* STAGE 2: EDUCAR (Persona-Specific Primary Course & Supporting Tools) */}
          {activeStage === "educar" && (
            <div
              data-testid="fpt-panel-educar"
              className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-white/10 min-h-[260px]">
                {!eduImgFailed ? (
                  <img
                    src={educationYouthImg}
                    alt="Pessoas aprendendo e dialogando em espaço ensolarado de Brasília-DF"
                    referrerPolicy="no-referrer"
                    onError={() => setEduImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-sky-900 to-slate-900 p-6 flex items-end text-white text-sm font-semibold">
                    Educação Científica em Brasília-DF
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                {blueprint.educarHighlights.map((item, idx) => (
                  <Link
                    key={item.id}
                    to={item.route}
                    className={`rounded-2xl border border-b-[3px] ${
                      idx === 0
                        ? "border-b-[#0284C7]"
                        : idx === 1
                          ? "border-b-[#F59E0B]"
                          : "border-b-[#059669]"
                    } p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      item.isPrimaryTrack
                        ? isDark
                          ? "border-amber-400/45 bg-[#09101D] hover:border-amber-300"
                          : "border-slate-200/90 bg-white hover:border-slate-300"
                        : isDark
                          ? "border-white/10 bg-[#09101D] hover:border-amber-400/50"
                          : "border-slate-200/90 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <p
                        className={`text-xs font-semibold ${
                          item.isPrimaryTrack
                            ? isDark
                              ? "text-amber-300"
                              : "text-sky-800"
                            : isDark
                              ? "text-slate-400"
                              : "text-slate-500"
                        }`}
                      >
                        {item.badge} · {item.durationLabel}
                      </p>
                      <h4
                        className={`text-base sm:text-lg font-bold ${
                          isDark ? "text-white" : "text-slate-950"
                        }`}
                      >
                        {item.title}
                      </h4>
                      <p
                        className={`text-sm leading-relaxed ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        {item.subtitle}
                      </p>
                      <p
                        className={`text-xs font-medium pt-0.5 ${
                          isDark ? "text-emerald-300" : "text-emerald-800"
                        }`}
                      >
                        Por que começar aqui: {item.whyStartHere}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
                        isDark ? "text-amber-300" : "text-sky-800"
                      }`}
                    >
                      <span>Abrir agora</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* STAGE 3: TRANSFORMAR (Strictly Scoped Persona Action Cards — Zero Out-of-Domain Leakage) */}
          {activeStage === "transformar" && (
            <div data-testid="fpt-panel-transformar" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {blueprint.transformarCards.map((card) => (
                  <article
                    key={card.id}
                    className={`rounded-2xl border border-b-[3px] ${
                      card.accentTone === "emerald"
                        ? "border-b-[#059669]"
                        : card.accentTone === "amber"
                          ? "border-b-[#F59E0B]"
                          : "border-b-[#0284C7]"
                    } p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ${
                      isDark
                        ? "border-white/10 bg-[#09101D]"
                        : "border-slate-200/90 bg-white"
                    }`}
                  >
                    <div>
                      <div
                        className={`flex items-center gap-2 text-xs font-semibold ${
                          card.accentTone === "emerald"
                            ? isDark
                              ? "text-emerald-300"
                              : "text-emerald-800"
                            : card.accentTone === "amber"
                              ? isDark
                                ? "text-amber-300"
                                : "text-amber-800"
                              : isDark
                                ? "text-sky-300"
                                : "text-sky-800"
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{card.eyebrow}</span>
                      </div>
                      <h4
                        className={`mt-2 text-lg font-bold ${
                          isDark ? "text-white" : "text-slate-950"
                        }`}
                      >
                        {card.title}
                      </h4>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        {card.description}
                      </p>
                      <p
                        className={`mt-3 text-xs leading-relaxed rounded-xl border p-3 ${
                          isDark
                            ? "border-white/10 bg-[#0E1729] text-slate-200"
                            : "border-slate-200/80 bg-slate-50 text-slate-700"
                        }`}
                      >
                        <strong>Por que isso faz diferença:</strong> {card.whyItMatters}
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center gap-4">
                      {card.route ? (
                        card.route.startsWith("#") ? (
                          <a
                            href={card.route}
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4 ${
                              isDark ? "text-amber-300" : "text-sky-800"
                            }`}
                          >
                            <span>{card.ctaLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={card.route}
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4 ${
                              isDark ? "text-amber-300" : "text-sky-800"
                            }`}
                          >
                            <span>{card.ctaLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        )
                      ) : null}

                      {card.externalUrl && (
                        <a
                          href={card.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 text-xs font-medium ${
                            isDark ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-950"
                          }`}
                        >
                          <span>Site oficial</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* STAGE 4: EVOLUIR */}
          {activeStage === "evoluir" && (
            <div
              data-testid="fpt-panel-evoluir"
              className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {blueprint.evoluirCards.map((card, idx) => (
                <a
                  key={card.id}
                  href={card.href}
                  className={`rounded-2xl border border-b-[3px] ${
                    idx === 0
                      ? "border-b-[#0284C7]"
                      : idx === 1
                        ? "border-b-[#F59E0B]"
                        : "border-b-[#059669]"
                  } p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between ${
                    isDark
                      ? "border-white/10 bg-[#09101D] hover:border-amber-400/50"
                      : "border-slate-200/90 bg-white hover:border-slate-300"
                  }`}
                >
                  <div>
                    <h4
                      className={`text-base font-bold ${
                        isDark ? "text-white" : "text-slate-950"
                      }`}
                    >
                      {card.title}
                    </h4>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {card.detail}
                    </p>
                  </div>
                  <span
                    className={`mt-4 inline-flex items-center gap-1.5 text-xs font-semibold ${
                      isDark ? "text-amber-300" : "text-sky-800"
                    }`}
                  >
                    <span>{card.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Always-Visible Dynamic 30/60/90-Day Implementation Guide */}
        <div id="transformar-guia" className="mt-12 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className={`text-xs font-semibold ${
                  isDark ? "text-amber-300" : "text-sky-800"
                }`}
              >
                {blueprint.isCitizen
                  ? "Roteiro Prático Personalizado · No seu ritmo"
                  : "Guia Prático de Implementação · Gerado para sua seleção"}
              </p>
              <h3
                className={`mt-1.5 text-xl sm:text-3xl font-bold tracking-tight [text-wrap:balance] ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                {guide.summaryHeadline}
              </h3>
            </div>
            <p
              className={`text-xs font-medium ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              {guide.complianceSeals.join(" · ")}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {guide.steps.map((step, idx) => (
              <article
                key={step.phase}
                className={`rounded-2xl border border-b-[3px] ${
                  idx === 0
                    ? "border-b-[#0284C7]"
                    : idx === 1
                      ? "border-b-[#F59E0B]"
                      : "border-b-[#059669]"
                } p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ${
                  isDark
                    ? "border-white/10 bg-[#0E1626]"
                    : "border-slate-200/90 bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-mono tabular-nums font-bold ${
                        isDark ? "text-amber-300" : "text-sky-800"
                      }`}
                    >
                      Ciclo {step.phase}
                    </span>
                    <span
                      className={`capitalize ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      Etapa {step.fptStage}
                    </span>
                  </div>

                  <h4
                    className={`mt-2 text-lg font-bold leading-snug ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    {step.headline}
                  </h4>

                  <p
                    className={`mt-2 text-xs font-semibold ${
                      isDark ? "text-emerald-300" : "text-emerald-700"
                    }`}
                  >
                    Conquista esperada: {step.deliverable}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {step.concreteActions.map((action) => (
                      <li
                        key={action}
                        className={`flex items-start gap-2 text-sm leading-relaxed ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isDark ? "text-amber-300" : "text-sky-700"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p
                  className={`mt-5 pt-4 border-t text-xs ${
                    isDark
                      ? "border-white/10 text-slate-400"
                      : "border-slate-200/80 text-slate-500"
                  }`}
                >
                  Sinal de progresso: {step.governanceIndicator}
                </p>
              </article>
            ))}
          </div>

          <p
            className={`mt-4 text-xs leading-relaxed ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {guide.paaDisclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
