import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Compass,
  HeartPulse,
  MapPin,
  ShieldCheck,
  Trees,
} from "lucide-react";
import observatoryCivicImg from "@/assets/images/brasilia_observatory_civic_1796165459282.jpg";
import {
  BRASILIA_RAS,
  NORMS_ALIGNMENT_MATRIX,
  getRaById,
  type BrasiliaSectorId,
} from "@/lib/brasilia/brasiliaData";
import type { PersonaKnowledgeBlueprint } from "@/lib/brasilia/brasiliaKnowledgeEngine";
import type { SectorNeuromarketingNarrative } from "@/lib/brasilia/neuromarketingCopySkill";

interface BrasiliaObservatorySectionProps {
  sectorId: BrasiliaSectorId;
  raId: string;
  onSelectRa: (raId: string) => void;
  blueprint: PersonaKnowledgeBlueprint;
  narrative: SectorNeuromarketingNarrative;
  isDark: boolean;
}

const FIB_NINE_DOMAINS = [
  "01. Bem-Estar Psicológico",
  "02. Saúde Integral",
  "03. Uso do Tempo",
  "04. Vitalidade Comunitária",
  "05. Educação",
  "06. Diversidade Cultural",
  "07. Meio Ambiente & Cerrado",
  "08. Boa Governança",
  "09. Padrão de Vida",
] as const;

export default function BrasiliaObservatorySection({
  sectorId,
  raId,
  onSelectRa,
  blueprint,
  isDark,
}: BrasiliaObservatorySectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const activeRa = getRaById(raId);
  const { section2Copy, personalJourneySteps, raEcosystemPulse } = blueprint;

  // Strict KM-Engine 2.0 scoping: display ONLY norms authorized for this persona
  const personaNorms = NORMS_ALIGNMENT_MATRIX.filter((item) =>
    blueprint.allowedNormIds.includes(item.id),
  );

  // MODE A: CITIZENS (Jovem 12-19 & Adulto/Família/60+)
  // Zero ISO/NR-1 bureaucracy: Personal Journey in Positive Psychology + Warm Community RA Pulse
  if (blueprint.section2Mode === "personal-journey" && raEcosystemPulse) {
    return (
      <section
        id="observatorio-df"
        data-testid="brasilia-personal-journey-section"
        className={`scroll-mt-20 border-t transition-colors duration-300 ${
          isDark
            ? "border-white/10 bg-[#070C16] text-slate-100"
            : "border-slate-200/90 bg-[#F8FAFC] text-slate-900"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 space-y-12">
          {/* Part 1: 3-Step Personal Journey in Positive Psychology & Emotion Science */}
          <div>
            <div className="max-w-3xl">
              <p
                className={`text-xs font-semibold ${
                  isDark ? "text-amber-300" : "text-sky-800"
                }`}
              >
                02. {section2Copy.eyebrow}
              </p>
              <h2
                className={`mt-2 text-2xl sm:text-4xl font-bold tracking-tight [text-wrap:balance] ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                {section2Copy.headline}
              </h2>
              <p
                className={`mt-3 text-sm sm:text-base leading-relaxed ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {section2Copy.subcopy}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
              {personalJourneySteps.map((step, idx) => (
                <article
                  key={step.stepNumber}
                  className={`rounded-2xl border border-b-[3px] ${
                    idx === 0
                      ? "border-b-[#0284C7]"
                      : idx === 1
                        ? "border-b-[#F59E0B]"
                        : "border-b-[#059669]"
                  } p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ${
                    isDark
                      ? "border-white/10 bg-[#0D1526]"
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
                        Passo {step.stepNumber}
                      </span>
                      <span className={isDark ? "text-slate-400" : "text-slate-500"}>
                        {step.durationCue}
                      </span>
                    </div>

                    <h3
                      className={`mt-2.5 text-lg font-bold leading-snug ${
                        isDark ? "text-white" : "text-slate-950"
                      }`}
                    >
                      {step.title}
                    </h3>

                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {step.humanExplanation}
                    </p>

                    <p
                      className={`mt-3 text-xs leading-relaxed rounded-xl border p-3 ${
                        isDark
                          ? "border-white/10 bg-[#080E1A] text-emerald-200"
                          : "border-emerald-200/70 bg-emerald-50/70 text-emerald-950"
                      }`}
                    >
                      <strong>Por que funciona:</strong> {step.whyItWorks}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/10">
                    <Link
                      to={step.route}
                      className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>{step.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Part 2: Warm Local RA Ecosystem Pulse (Territorial FIB Survey + Local Companies/Schools + Parks) */}
          <div
            data-testid="citizen-ra-ecosystem-pulse"
            className={`rounded-3xl border p-6 sm:p-8 ${
              isDark
                ? "border-white/15 bg-[#0D1526]"
                : "border-slate-200/90 bg-white"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-white/10">
              <div className="max-w-2xl">
                <p
                  className={`text-xs font-semibold inline-flex items-center gap-1.5 ${
                    isDark ? "text-amber-300" : "text-sky-800"
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{raEcosystemPulse.eyebrow}</span>
                </p>
                <h3
                  className={`mt-2 text-xl sm:text-2xl font-bold tracking-tight [text-wrap:balance] ${
                    isDark ? "text-white" : "text-slate-950"
                  }`}
                >
                  {raEcosystemPulse.headline}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <label className="sr-only" htmlFor="citizen-ra-pulse-switcher">
                  Trocar sua região no Distrito Federal
                </label>
                <select
                  id="citizen-ra-pulse-switcher"
                  data-testid="observatory-ra-switcher"
                  value={raId}
                  onChange={(e) => onSelectRa(e.target.value)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                    isDark
                      ? "bg-[#070C16] border-white/15 text-white"
                      : "bg-slate-50 border-slate-300 text-slate-900"
                  }`}
                >
                  {BRASILIA_RAS.map((ra) => (
                    <option key={ra.id} value={ra.id}>
                      {ra.romanCode} — {ra.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Announcement 1: Territorial FIB Survey in their RA */}
              <div
                className={`rounded-2xl border border-b-[3px] border-b-[#0284C7] p-5 flex flex-col justify-between shadow-sm ${
                  isDark
                    ? "border-amber-400/35 bg-[#080E1A]"
                    : "border-sky-200 bg-sky-50/50"
                }`}
              >
                <div>
                  <div
                    className={`flex items-center gap-2 text-xs font-semibold ${
                      isDark ? "text-amber-300" : "text-sky-800"
                    }`}
                  >
                    <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Escuta Territorial · Sua Voz Importa</span>
                  </div>
                  <h4
                    className={`mt-2 text-base font-bold leading-snug ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    {raEcosystemPulse.surveyAnnouncementTitle}
                  </h4>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    {raEcosystemPulse.surveyAnnouncementBody}
                  </p>
                </div>
                <a
                  href="#adesao-parceiros"
                  className={`mt-4 inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4 ${
                    isDark ? "text-amber-300" : "text-sky-800"
                  }`}
                >
                  <span>{raEcosystemPulse.surveyCtaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Announcement 2: Local Companies, Schools & Projects Promoting Wellbeing */}
              <div
                className={`rounded-2xl border border-b-[3px] border-b-[#F59E0B] p-5 flex flex-col justify-between shadow-sm ${
                  isDark
                    ? "border-white/10 bg-[#080E1A]"
                    : "border-slate-200 bg-slate-50/80"
                }`}
              >
                <div>
                  <div
                    className={`flex items-center gap-2 text-xs font-semibold ${
                      isDark ? "text-emerald-300" : "text-emerald-800"
                    }`}
                  >
                    <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Ecossistema Local em Mobilização</span>
                  </div>
                  <h4
                    className={`mt-2 text-base font-bold leading-snug ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    {raEcosystemPulse.ecosystemPresenceTitle}
                  </h4>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    {raEcosystemPulse.ecosystemPresenceBody}
                  </p>
                </div>
                <p
                  className={`mt-4 pt-3 border-t text-[11px] leading-relaxed ${
                    isDark
                      ? "border-white/10 text-slate-400"
                      : "border-slate-200 text-slate-500"
                  }`}
                >
                  {raEcosystemPulse.verifiedReachCaption}
                </p>
              </div>

              {/* Announcement 3: Parks & Biophilic Community Spaces in their RA */}
              <div
                className={`rounded-2xl border border-b-[3px] border-b-[#059669] p-5 flex flex-col justify-between shadow-sm ${
                  isDark
                    ? "border-white/10 bg-[#080E1A]"
                    : "border-slate-200 bg-slate-50/80"
                }`}
              >
                <div>
                  <div
                    className={`flex items-center gap-2 text-xs font-semibold ${
                      isDark ? "text-emerald-300" : "text-emerald-800"
                    }`}
                  >
                    <Trees className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Biofilia · Regra dos 120 min/semana</span>
                  </div>
                  <h4
                    className={`mt-2 text-base font-bold leading-snug ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    {raEcosystemPulse.localSpacesTitle}
                  </h4>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    {raEcosystemPulse.localSpacesList}.
                  </p>
                </div>
                <p
                  className={`mt-4 pt-3 border-t text-xs leading-relaxed ${
                    isDark
                      ? "border-white/10 text-slate-300"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  Caminhar 120 minutos por semana em áreas verdes (White et al., 2019) fortalece o
                  humor e reduz o cansaço mental.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // MODE B: ORGANIZATIONAL / INSTITUTIONAL PERSONAS
  // (Educação, Empresas, Saúde, Governo, Sociedade Civil — strictly scoped!)
  return (
    <section
      id="observatorio-df"
      data-testid="brasilia-observatory-section"
      className={`scroll-mt-20 border-t transition-colors duration-300 ${
        isDark
          ? "border-white/10 bg-[#070C16] text-slate-100"
          : "border-slate-200/90 bg-[#F8FAFC] text-slate-900"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
        {/* Header + Editorial Photo Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p
                className={`text-xs font-semibold ${
                  isDark ? "text-amber-300" : "text-sky-800"
                }`}
              >
                02. {section2Copy.eyebrow}
              </p>
              <h2
                className={`mt-2 text-2xl sm:text-4xl font-bold tracking-tight [text-wrap:balance] ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                {section2Copy.headline}
              </h2>
              <p
                className={`mt-3 text-sm sm:text-base leading-relaxed ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {section2Copy.subcopy}
              </p>
            </div>

            {/* Optional Clinical Frontier Notice for Saúde */}
            {section2Copy.clinicalFrontierNotice && (
              <div
                className={`mt-5 rounded-2xl border p-4 flex items-start gap-3 ${
                  isDark
                    ? "border-teal-400/40 bg-teal-950/40 text-teal-100"
                    : "border-teal-600/30 bg-teal-50 text-teal-950"
                }`}
              >
                <HeartPulse className="w-5 h-5 shrink-0 mt-0.5 text-teal-600 dark:text-teal-300" aria-hidden="true" />
                <p className="text-xs sm:text-sm leading-relaxed">
                  {section2Copy.clinicalFrontierNotice}
                </p>
              </div>
            )}

            {/* Interactive RA Territory Card */}
            <div
              className={`mt-6 rounded-2xl border p-5 sm:p-6 ${
                isDark
                  ? "border-white/10 bg-[#0D1526]"
                  : "border-slate-200/90 bg-white"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <MapPin
                    className={`w-4 h-4 ${isDark ? "text-amber-300" : "text-sky-700"}`}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold">
                    Território em Foco · Macro-região {activeRa.macroRegion}
                  </span>
                </div>

                <label className="sr-only" htmlFor="observatory-ra-switcher">
                  Trocar Região Administrativa
                </label>
                <select
                  id="observatory-ra-switcher"
                  data-testid="observatory-ra-switcher"
                  value={raId}
                  onChange={(e) => onSelectRa(e.target.value)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                    isDark
                      ? "bg-[#070C16] border-white/15 text-white"
                      : "bg-slate-50 border-slate-300 text-slate-900"
                  }`}
                >
                  {BRASILIA_RAS.map((ra) => (
                    <option key={ra.id} value={ra.id}>
                      {ra.romanCode} — {ra.name}
                    </option>
                  ))}
                </select>
              </div>

              <h3
                className={`mt-3 text-xl font-bold ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                {activeRa.name} ({activeRa.romanCode})
              </h3>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {activeRa.territorialFocus}. Principais pontos de mobilização:{" "}
                {activeRa.keyCommunitySpaces}.
              </p>

              <div
                className={`mt-4 pt-4 border-t text-xs leading-relaxed ${
                  isDark
                    ? "border-white/10 text-slate-400"
                    : "border-slate-200/80 text-slate-600"
                }`}
              >
                <strong>Transparência PAA v4.0 (Zero Dados Inventados):</strong> os indicadores
                numéricos específicos de {activeRa.name} são populados exclusivamente a partir da
                coleta real da Fase 1 — jamais estimados artificialmente.
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/10 min-h-[280px] relative">
            {!imgFailed ? (
              <img
                src={observatoryCivicImg}
                alt="Lideranças comunitárias e gestores urbanos colaborando com mapas territoriais em pavilhão modernista de Brasília-DF"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-sky-900 to-slate-900 p-6 flex items-end text-white text-sm font-semibold">
                Governança & Evidências · Brasília-DF
              </div>
            )}
          </div>
        </div>

        {/* 9 Domains of 1st FIB-DF Survey (Shown ONLY for Governo & Sociedade Civil) */}
        {section2Copy.showNineFibDomains && (
          <div
            data-testid="fib-nine-domains-panel"
            className={`mt-8 rounded-2xl border p-6 ${
              isDark
                ? "border-white/10 bg-[#0D1526]"
                : "border-slate-200/90 bg-white"
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3
                className={`text-base sm:text-lg font-bold ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                Os 9 Domínios da Pesquisa FIB em Brasília-DF
              </h3>
              <span className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                Metodologia ONU Res. 65/309 · 1ª Pesquisa de Felicidade do DF
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
              {FIB_NINE_DOMAINS.map((domain) => (
                <div
                  key={domain}
                  className={`py-2 border-b text-sm font-medium ${
                    isDark
                      ? "border-white/10 text-slate-200"
                      : "border-slate-200/80 text-slate-800"
                  }`}
                >
                  {domain}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Strictly Scoped Norms & Social Certifications Matrix */}
        {section2Copy.showNormsMatrix && personaNorms.length > 0 && (
          <div className="mt-10" data-testid="persona-norms-matrix">
            <div>
              <h3
                className={`text-xl sm:text-2xl font-bold tracking-tight ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                {section2Copy.normsSectionTitle}
              </h3>
              {section2Copy.normsSectionSubtitle && (
                <p
                  className={`mt-1 text-sm ${
                    isDark ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  {section2Copy.normsSectionSubtitle}
                </p>
              )}
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {personaNorms.map((norm, idx) => {
                const isDirectMatch = norm.relevantSectors.includes(sectorId);
                const bottomLine =
                  idx % 3 === 0
                    ? "border-b-[#0284C7]"
                    : idx % 3 === 1
                      ? "border-b-[#F59E0B]"
                      : "border-b-[#059669]";
                return (
                  <article
                    key={norm.id}
                    className={`rounded-2xl border border-b-[3px] ${bottomLine} p-5 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ${
                      isDirectMatch
                        ? isDark
                          ? "border-amber-400/40 bg-[#0D1526]"
                          : "border-slate-200/90 bg-white"
                        : isDark
                          ? "border-white/10 bg-[#0D1526]/70"
                          : "border-slate-200 bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span
                          className={`font-mono font-semibold ${
                            isDark ? "text-amber-300" : "text-sky-800"
                          }`}
                        >
                          {norm.standardCode}
                        </span>
                        <span className={isDark ? "text-slate-400" : "text-slate-500"}>
                          {norm.category}
                        </span>
                      </div>

                      <h4
                        className={`mt-2 text-base font-bold leading-snug ${
                          isDark ? "text-white" : "text-slate-950"
                        }`}
                      >
                        {norm.title}
                      </h4>

                      <p
                        className={`mt-2 text-xs leading-relaxed ${
                          isDark ? "text-slate-400" : "text-slate-600"
                        }`}
                      >
                        <strong>Desafio real:</strong> {norm.cityPainAddressed}
                      </p>
                      <p
                        className={`mt-2 text-xs leading-relaxed ${
                          isDark ? "text-slate-200" : "text-slate-700"
                        }`}
                      >
                        <strong>Resposta na plataforma:</strong> {norm.howPlatformAddresses}
                      </p>
                    </div>

                    <div
                      className={`mt-4 pt-3 border-t flex items-center gap-1.5 text-xs font-semibold ${
                        isDark
                          ? "border-white/10 text-emerald-300"
                          : "border-slate-200/80 text-emerald-700"
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Aplicação direta p/ {blueprint.personaShortLabel}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
