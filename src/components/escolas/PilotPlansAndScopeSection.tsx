import { useState } from "react";
import { ArrowRight, CheckCircle2, SlidersHorizontal, Sparkles } from "lucide-react";
import {
  PILOT_PLANS,
  computePilotRecommendation,
  type PilotPlanId,
} from "@/lib/escolas/escolasEvidenceData";

interface PilotPlansAndScopeSectionProps {
  selectedPlanId: PilotPlanId;
  onSelectPlanAndScroll: (planId: PilotPlanId, customScopeSummary?: string, suggestedStudents?: number) => void;
}

export default function PilotPlansAndScopeSection({
  selectedPlanId,
  onSelectPlanAndScroll,
}: PilotPlansAndScopeSectionProps) {
  const [students, setStudents] = useState(180);
  const [educators, setEducators] = useState(28);
  const [includeEducatorsCourse, setIncludeEducatorsCourse] = useState(true);
  const [includeNr1, setIncludeNr1] = useState(true);

  const recommendation = computePilotRecommendation({
    students,
    educators,
    includeEducatorsCourse,
    includeNr1,
  });

  return (
    <section
      id="planos-piloto"
      aria-labelledby="planos-piloto-heading"
      className="py-20 lg:py-24 bg-[#FAF9F5] dark:bg-[#111622]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B6E75] dark:text-[#2DD4BF] mb-3">
            Modalidades de Entrada · Piloto Assistido 2027
          </p>
          <h2
            id="planos-piloto-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-[#162033] dark:text-[#F6F2EB] leading-[1.08] mb-4"
          >
            Escolha o formato ideal para começar com segurança e resultado visível
          </h2>
          <p className="text-base sm:text-lg text-[#4A5568] dark:text-slate-300 leading-relaxed">
            Todos os pilotos contam com acompanhamento da nossa equipe do início à devolutiva
            executiva — com condições institucionais especiais para escolas públicas e ONGs.
          </p>
        </div>

        {/* 3 Clean Comparison Cards */}
        <div className="grid lg:grid-cols-3 gap-6 mb-14">
          {PILOT_PLANS.map((plan) => {
            const isSelected = selectedPlanId === plan.id;
            const isRecommended = Boolean(plan.recommended);

            return (
              <div
                key={plan.id}
                className={`relative overflow-hidden rounded-3xl p-6 sm:p-7 flex flex-col justify-between border transition-all ${
                  isRecommended
                    ? "bg-[#162033] text-white border-[#162033] shadow-xl dark:bg-[#1C273D] dark:border-[#FFBD0C]/50"
                    : "bg-white dark:bg-[#171F30] text-[#162033] dark:text-[#F6F2EB] border-[#E4DDD0] dark:border-[#273043] hover:border-[#0B6E75]"
                }`}
              >
                {isRecommended && (
                  <div
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{
                      background:
                        "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)",
                    }}
                    aria-hidden="true"
                  />
                )}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-[0.16em] ${
                        isRecommended
                          ? "text-[#FFBD0C]"
                          : "text-[#0B6E75] dark:text-[#2DD4BF]"
                      }`}
                    >
                      {plan.tag}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isRecommended
                          ? "text-slate-300"
                          : "text-[#5B6475] dark:text-slate-400"
                      }`}
                    >
                      {plan.duration}
                    </span>
                  </div>

                  <h3 className="text-2xl font-display font-bold mb-2">{plan.name}</h3>
                  <p
                    className={`text-xs font-medium mb-4 ${
                      isRecommended ? "text-slate-300" : "text-[#0B6E75] dark:text-[#2DD4BF]"
                    }`}
                  >
                    {plan.audienceSummary}
                  </p>
                  <p
                    className={`text-sm leading-relaxed pb-5 mb-5 border-b ${
                      isRecommended
                        ? "text-slate-200 border-white/15"
                        : "text-[#4A5568] dark:text-slate-300 border-[#EFEAE0] dark:border-[#273043]"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <ul className="space-y-3 mb-7">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm leading-snug">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isRecommended ? "text-[#FFBD0C]" : "text-[#0B6E75] dark:text-[#2DD4BF]"
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            isRecommended
                              ? "text-slate-100"
                              : "text-[#162033] dark:text-slate-200"
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlanAndScroll(plan.id)}
                  className={`w-full min-h-[48px] px-5 py-3 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isRecommended
                      ? "bg-[#FFBD0C] hover:bg-[#F5B000] text-[#162033]"
                      : isSelected
                        ? "bg-[#0B6E75] text-white hover:bg-[#09595F]"
                        : "bg-[#162033] hover:bg-[#23324D] text-white dark:bg-white dark:text-[#162033] dark:hover:bg-slate-200"
                  }`}
                >
                  <span>{isSelected ? "Selecionado · Ir para proposta" : plan.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>

        {/* 10-Second Interactive Pilot Scope Configurator */}
        <div className="rounded-3xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-6 sm:p-8 lg:p-10 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF] mb-2">
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dimensione seu Piloto em 10 segundos</span>
                </div>
                <h3 className="text-2xl font-display font-bold text-[#162033] dark:text-white">
                  Simule o desenho ideal para a sua realidade escolar
                </h3>
              </div>

              {/* Sliders */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-baseline justify-between mb-2">
                    <label
                      htmlFor="pilot-students-range"
                      className="text-xs font-semibold text-[#4A5568] dark:text-slate-300"
                    >
                      Estudantes no piloto
                    </label>
                    <span className="text-lg font-display font-bold text-[#162033] dark:text-white tabular-nums">
                      {students} alunos
                    </span>
                  </div>
                  <input
                    id="pilot-students-range"
                    type="range"
                    min={30}
                    max={1000}
                    step={10}
                    value={students}
                    onChange={(e) => setStudents(Number(e.target.value))}
                    className="w-full accent-[#0B6E75] cursor-pointer"
                  />
                  <p className="text-[11px] text-[#5B6475] dark:text-slate-400 mt-1">
                    Estimativa de ~{recommendation.estimatedClasses}{" "}
                    {recommendation.estimatedClasses === 1 ? "turma" : "turmas"}
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between mb-2">
                    <label
                      htmlFor="pilot-educators-range"
                      className="text-xs font-semibold text-[#4A5568] dark:text-slate-300"
                    >
                      Educadores e equipe
                    </label>
                    <span className="text-lg font-display font-bold text-[#162033] dark:text-white tabular-nums">
                      {educators} pessoas
                    </span>
                  </div>
                  <input
                    id="pilot-educators-range"
                    type="range"
                    min={5}
                    max={200}
                    step={5}
                    value={educators}
                    onChange={(e) => setEducators(Number(e.target.value))}
                    className="w-full accent-[#D71765] cursor-pointer"
                  />
                  <p className="text-[11px] text-[#5B6475] dark:text-slate-400 mt-1">
                    Docentes, coordenação e equipe administrativa
                  </p>
                </div>
              </div>

              {/* Ecosystem Inclusion Switches */}
              <div className="grid sm:grid-cols-2 gap-3">
                <label className="flex items-start gap-3 p-4 rounded-2xl border border-[#E4DDD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#111726] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeEducatorsCourse}
                    onChange={(e) => setIncludeEducatorsCourse(e.target.checked)}
                    className="mt-1 accent-[#D71765] w-4 h-4 rounded"
                  />
                  <span>
                    <span className="block text-sm font-bold text-[#162033] dark:text-white">
                      Incluir Curso 7 Eixos para Equipe
                    </span>
                    <span className="block text-xs text-[#5B6475] dark:text-slate-400 mt-0.5">
                      Formação em Ciência da Felicidade para professores e colaboradores
                    </span>
                  </span>
                </label>

                <label className="flex items-start gap-3 p-4 rounded-2xl border border-[#E4DDD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#111726] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeNr1}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setIncludeNr1(next);
                      if (next) setIncludeEducatorsCourse(true);
                    }}
                    className="mt-1 accent-[#0B6E75] w-4 h-4 rounded"
                  />
                  <span>
                    <span className="block text-sm font-bold text-[#162033] dark:text-white">
                      Incluir Base Científica NR-1 (+3.000 artigos)
                    </span>
                    <span className="block text-xs text-[#5B6475] dark:text-slate-400 mt-0.5">
                      Drivers de bem-estar no trabalho e riscos psicossociais (GRO/PGR) da equipe
                    </span>
                  </span>
                </label>
              </div>
            </div>

            {/* Instant Recommendation Card */}
            <div className="lg:col-span-5 rounded-2xl bg-[#F5F1E8] dark:bg-[#111726] border border-[#E4DDD0] dark:border-[#273043] p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Recomendação sugerida
                </span>
                <span className="text-xs font-semibold text-[#5B6475] dark:text-slate-400 tabular-nums">
                  ~{recommendation.durationWeeks} semanas
                </span>
              </div>

              <h4 className="text-xl font-display font-bold text-[#162033] dark:text-white">
                {recommendation.recommendedPlanName}
              </h4>

              <ul className="space-y-2.5">
                {recommendation.highlights.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#162033] dark:text-slate-200 leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() =>
                  onSelectPlanAndScroll(
                    recommendation.recommendedPlanId,
                    recommendation.summaryText,
                    students,
                  )
                }
                className="w-full min-h-[46px] px-5 py-3 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-[#FFBD0C] dark:text-[#162033] dark:hover:bg-[#F5B000] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Levar este desenho para a proposta</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
