import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  Brain,
  Briefcase,
  CheckCircle2,
  HeartHandshake,
  Info,
  PhoneCall,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import {
  CRISIS_DEEP_STATS,
  CVV_SUPPORT_NOTICE,
  FLORAL_METHODOLOGY_PHASES,
  LYUBOMIRSKY_DONUT_SLICES,
  ORGANIZATIONAL_BENEFITS,
  YALE_INDEPENDENCE_NOTICE,
  type CrisisAudienceTab,
  type ScienceModalKind,
} from "@/lib/wellbeing-science/crisisAndPurposeData";

interface ScienceInsightsModalProps {
  openKind: ScienceModalKind | null;
  initialCrisisAudience?: CrisisAudienceTab;
  onChangeKind: (kind: ScienceModalKind) => void;
  onClose: () => void;
}

const MODAL_TABS: readonly {
  id: ScienceModalKind;
  label: string;
  icon: typeof AlertTriangle;
}[] = [
  { id: "crise", label: "Panorama da Crise", icon: AlertTriangle },
  { id: "ciencia", label: "Ciência & 40% Treinável", icon: Brain },
  { id: "organizacional", label: "Benefícios Organizacionais", icon: Briefcase },
];

export default function ScienceInsightsModal({
  openKind,
  initialCrisisAudience = "adolescentes",
  onChangeKind,
  onClose,
}: ScienceInsightsModalProps) {
  const [crisisTab, setCrisisTab] = useState<CrisisAudienceTab>(initialCrisisAudience);

  useEffect(() => {
    setCrisisTab(initialCrisisAudience);
  }, [initialCrisisAudience, openKind]);

  useEffect(() => {
    if (!openKind) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openKind, onClose]);

  if (!openKind || typeof document === "undefined") return null;

  const filteredCrisisStats = CRISIS_DEEP_STATS.filter((s) => s.audience === crisisTab);
  const gainBenefits = ORGANIZATIONAL_BENEFITS.filter((b) => b.direction === "gain");
  const reductionBenefits = ORGANIZATIONAL_BENEFITS.filter((b) => b.direction === "reduction");

  const modalNode = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-[#0B1220]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="science-insights-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] rounded-3xl bg-[#FAF9F5] dark:bg-[#141B2B] text-[#162033] dark:text-[#F6F2EB] border border-[#E4DDD0] dark:border-[#29354E] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Chromatic Editorial Bar */}
        <div className="flex h-1.5 w-full shrink-0" aria-hidden="true">
          <div className="w-[34%] bg-[#0B6E75]" />
          <div className="w-[24%] bg-[#FFBD0C]" />
          <div className="w-[22%] bg-[#D71765]" />
          <div className="w-[20%] bg-[#4EAD2B]" />
        </div>

        {/* Sticky Header + Seamless 3-Window Switcher */}
        <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-[#E6DFD2] dark:border-[#243047] bg-white dark:bg-[#171F30] shrink-0">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0B6E75] dark:text-[#2DD4BF]">
                Dossiê Instrucional Gráfico · Ciência da Felicidade
              </p>
              <h3
                id="science-insights-modal-title"
                className="font-display font-bold text-xl sm:text-2xl text-[#162033] dark:text-white mt-0.5"
              >
                {openKind === "crise" && "Há uma crise silenciosa nas escolas brasileiras"}
                {openKind === "ciencia" && "A boa notícia que a ciência confirma: 40% é treinável"}
                {openKind === "organizacional" &&
                  "Benefícios organizacionais e econômicos da felicidade"}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar janela informativa"
              className="w-10 h-10 rounded-xl border border-[#E4DDD0] dark:border-[#2B3750] flex items-center justify-center text-[#4A5568] dark:text-slate-300 hover:bg-[#EFEAE0] dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Alternar dossiê científico"
            className="grid grid-cols-1 sm:grid-cols-3 gap-2"
          >
            {MODAL_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = openKind === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeKind(tab.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#162033] text-white dark:bg-[#FFBD0C] dark:text-[#162033]"
                      : "bg-[#FAF9F5] dark:bg-[#111726] text-[#4A5568] dark:text-slate-300 border border-[#E4DDD0] dark:border-[#273043] hover:border-[#0B6E75]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Instructional Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6">
          {/* PANEL 1: CRISE BRASIL 2024–2026 */}
          {openKind === "crise" && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#4A5568] dark:text-slate-300 max-w-2xl leading-relaxed">
                  Os números abaixo vêm de levantamentos oficiais (<strong>IBGE, Oxford, CNTE,
                  Fiocruz, Apeoesp, Sinte-SC/UFSC e DIEESE</strong>). Não são opinião: são o retrato
                  real de quem precisa de cuidado — e de quem cuida deles.
                </p>

                <div className="inline-flex rounded-xl p-1 bg-[#EFEAE0] dark:bg-[#101624] shrink-0 self-start">
                  {(["adolescentes", "professores"] as const).map((tabKey) => {
                    const active = crisisTab === tabKey;
                    return (
                      <button
                        key={tabKey}
                        type="button"
                        onClick={() => setCrisisTab(tabKey)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-[#162033] text-white dark:bg-white dark:text-[#162033] shadow-xs"
                            : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033]"
                        }`}
                      >
                        {tabKey === "adolescentes" ? "Adolescentes" : "Professores"}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Graphic Proportion Bars + Detailed Cards */}
              <div className="grid md:grid-cols-2 gap-4">
                {filteredCrisisStats.map((stat) => (
                  <div
                    key={stat.id}
                    className="rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-3 mb-2">
                        <span
                          className="font-display font-bold text-3xl sm:text-4xl tabular-nums leading-none"
                          style={{ color: stat.accentHex }}
                        >
                          {stat.value}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5B6475] dark:text-slate-400 text-right">
                          {stat.title}
                        </span>
                      </div>

                      {typeof stat.numericPercent === "number" && (
                        <div className="h-2 w-full rounded-full bg-[#EFEAE0] dark:bg-[#101624] overflow-hidden mb-3">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${Math.min(100, stat.numericPercent)}%`,
                              backgroundColor: stat.accentHex,
                            }}
                          />
                        </div>
                      )}

                      <p className="text-xs font-bold text-[#162033] dark:text-white mb-1.5">
                        {stat.label}
                      </p>
                      <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {stat.detail}
                      </p>
                    </div>
                    <p className="text-[11px] text-[#5B6475] dark:text-slate-400 mt-4 pt-3 border-t border-[#EFEAE0] dark:border-[#242D3F]">
                      <strong>Fonte:</strong> {stat.source}
                    </p>
                  </div>
                ))}
              </div>

              {/* Mandatory Compassionate CVV 188 Care Banner */}
              <div className="rounded-2xl bg-[#EFFCFC] dark:bg-[#0B6E75]/15 border border-[#A5E8EC] dark:border-[#0B6E75]/40 p-4 sm:p-5 flex items-start gap-3.5">
                <PhoneCall
                  className="w-5 h-5 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-xs sm:text-sm text-[#162033] dark:text-slate-100 leading-relaxed">
                  <strong className="block font-bold mb-0.5">{CVV_SUPPORT_NOTICE.title}</strong>
                  <span>{CVV_SUPPORT_NOTICE.text}</span>
                </div>
              </div>
            </>
          )}

          {/* PANEL 2: CIÊNCIA DA FELICIDADE & 40% TREINÁVEL */}
          {openKind === "ciencia" && (
            <>
              <div className="grid md:grid-cols-12 gap-6 items-center rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-5 sm:p-6">
                {/* Custom Instructional SVG Donut: 50% / 10% / 40% */}
                <div className="md:col-span-5 flex flex-col items-center justify-center">
                  <svg
                    viewBox="0 0 220 220"
                    className="w-48 h-48 sm:w-52 sm:h-52"
                    role="img"
                    aria-label="Distribuição científica de Lyubomirsky (2008): 50% genética, 10% circunstâncias e 40% hábitos treináveis"
                  >
                    {/* Base circle r=78, circumference = 490.09 */}
                    <circle
                      cx="110"
                      cy="110"
                      r="78"
                      fill="none"
                      stroke="#94A3B8"
                      strokeWidth="26"
                      strokeDasharray="245.04 490.09"
                      strokeDashoffset="0"
                      transform="rotate(-90 110 110)"
                    />
                    <circle
                      cx="110"
                      cy="110"
                      r="78"
                      fill="none"
                      stroke="#FEA917"
                      strokeWidth="26"
                      strokeDasharray="49.01 490.09"
                      strokeDashoffset="-245.04"
                      transform="rotate(-90 110 110)"
                    />
                    <circle
                      cx="110"
                      cy="110"
                      r="78"
                      fill="none"
                      stroke="#0B6E75"
                      strokeWidth="26"
                      strokeDasharray="196.04 490.09"
                      strokeDashoffset="-294.05"
                      transform="rotate(-90 110 110)"
                    />
                    <text
                      x="110"
                      y="102"
                      textAnchor="middle"
                      className="fill-[#162033] dark:fill-white font-display font-bold"
                      fontSize="34"
                    >
                      40%
                    </text>
                    <text
                      x="110"
                      y="124"
                      textAnchor="middle"
                      className="fill-[#0B6E75] dark:fill-[#2DD4BF] font-semibold"
                      fontSize="12"
                    >
                      TREINÁVEL
                    </text>
                    <text
                      x="110"
                      y="141"
                      textAnchor="middle"
                      className="fill-[#5B6475] dark:fill-slate-400"
                      fontSize="10"
                    >
                      Lyubomirsky (2008)
                    </text>
                  </svg>
                </div>

                <div className="md:col-span-7 space-y-4">
                  <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    Neurociência afetiva, psicologia positiva e economia comportamental convergem:
                    o bem-estar não é sorte nem privilégio fixo.{" "}
                    <strong className="text-[#162033] dark:text-white">
                      Cerca de 40% da nossa felicidade responde aos hábitos, pensamentos e relações
                      que cultivamos todos os dias
                    </strong>{" "}
                    (Lyubomirsky, 2008).
                  </p>
                  <div className="space-y-2.5">
                    {LYUBOMIRSKY_DONUT_SLICES.map((slice) => (
                      <div key={slice.id} className="flex items-start gap-3">
                        <span
                          className="w-3 h-3 rounded-full shrink-0 mt-1"
                          style={{ backgroundColor: slice.color }}
                          aria-hidden="true"
                        />
                        <div className="text-xs leading-relaxed">
                          <span className="font-bold text-[#162033] dark:text-white">
                            {slice.percent}% · {slice.label}
                          </span>
                          <span className="text-[#5B6475] dark:text-slate-400">
                            {" "}
                            — {slice.note}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floral Methodology 4-Step Flow */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF] mb-3">
                  Metodologia Floral · FIB + PERMA+V + VIA + COPSOQ II
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {FLORAL_METHODOLOGY_PHASES.map((phase) => (
                    <div
                      key={phase.step}
                      className="rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-4"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className="text-xs font-bold px-2 py-0.5 rounded-md text-white tabular-nums"
                          style={{ backgroundColor: phase.accentHex }}
                        >
                          {phase.step}
                        </span>
                        <Sparkles className="w-3.5 h-3.5 text-[#5B6475]" aria-hidden="true" />
                      </div>
                      <h4 className="font-display font-bold text-base text-[#162033] dark:text-white">
                        {phase.name}
                      </h4>
                      <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-1 leading-relaxed">
                        {phase.tagline}
                      </p>
                      <p className="text-[10px] font-semibold text-[#0B6E75] dark:text-[#2DD4BF] mt-2.5">
                        {phase.instruments}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#FFFBEB] dark:bg-amber-500/10 border border-[#F7DC88] dark:border-amber-400/30 p-4 flex items-start gap-3 text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                <Info className="w-4 h-4 text-[#8A5A00] dark:text-[#FFBD0C] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{YALE_INDEPENDENCE_NOTICE}</span>
              </div>
            </>
          )}

          {/* PANEL 3: BENEFÍCIOS ORGANIZACIONAIS E ECONÔMICOS */}
          {openKind === "organizacional" && (
            <>
              <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                Promover bem-estar baseado em evidências não é apenas um compromisso humano — gera
                retorno mensurável em escolas, redes públicas e empresas. Síntese divulgada por{" "}
                <strong className="text-[#162033] dark:text-white">Delivering Happiness</strong>,
                com referências a pesquisas de{" "}
                <strong className="text-[#162033] dark:text-white">
                  Gallup, Shawn Achor e Martin Seligman
                </strong>
                :
              </p>

              <div className="grid md:grid-cols-2 gap-5">
                {/* Positive Accelerators */}
                <div className="rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                    <TrendingUp className="w-4 h-4" aria-hidden="true" />
                    <span>Ganhos de Potência &amp; Criação</span>
                  </div>
                  {gainBenefits.map((metric) => (
                    <div
                      key={metric.id}
                      className="p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#111726] border border-[#EAE3D7] dark:border-[#242D3F]"
                    >
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <span
                          className="font-display font-bold text-2xl sm:text-3xl tabular-nums"
                          style={{ color: metric.accentHex }}
                        >
                          {metric.value}
                        </span>
                        <span className="text-sm font-bold text-[#162033] dark:text-white">
                          {metric.label}
                        </span>
                      </div>
                      <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {metric.schoolAndOrgApplication}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Risk & Cost Reductions */}
                <div className="rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-5 space-y-3.5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#D71765] dark:text-[#F472B6]">
                    <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                    <span>Redução de Perdas &amp; Esgotamento</span>
                  </div>
                  {reductionBenefits.map((metric) => (
                    <div
                      key={metric.id}
                      className="p-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#111726] border border-[#EAE3D7] dark:border-[#242D3F] flex items-start justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#162033] dark:text-white">
                          {metric.label}
                        </p>
                        <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-0.5 leading-relaxed">
                          {metric.schoolAndOrgApplication}
                        </p>
                      </div>
                      <span
                        className="font-display font-bold text-xl sm:text-2xl tabular-nums shrink-0"
                        style={{ color: metric.accentHex }}
                      >
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#162033] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#FFBD0C] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                    Quando uma escola ou organização cuida de jovens e educadores ao mesmo tempo,
                    reduz afastamentos, retém talentos e cria um ambiente de aprendizagem mais vivo.
                  </p>
                </div>
                <Link
                  to="/proposito-metodologico"
                  onClick={onClose}
                  className="min-h-[40px] px-4 rounded-xl bg-[#FFBD0C] hover:bg-[#F5B000] text-[#162033] text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>Ver Dossiê Completo</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </>
          )}
        </div>

        {/* Clean Action Footer */}
        <div className="px-5 sm:px-7 py-4 border-t border-[#E6DFD2] dark:border-[#243047] bg-white dark:bg-[#171F30] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <Link
            to="/proposito-metodologico"
            onClick={onClose}
            className="text-xs font-bold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1.5"
          >
            <span>Ler Manifesto: Propósito &amp; Princípios Metodológicos</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <div className="flex items-center gap-2.5">
            <Link
              to="/escolas"
              onClick={onClose}
              className="min-h-[38px] px-4 rounded-xl border border-[#E4DDD0] dark:border-[#2B3750] text-xs font-semibold text-[#162033] dark:text-white hover:bg-[#FAF9F5] dark:hover:bg-slate-800 inline-flex items-center justify-center transition-colors"
            >
              Programa para Escolas
            </Link>
            <Link
              to="/module/mentiras"
              onClick={onClose}
              className="min-h-[38px] px-4 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-[#FFBD0C] dark:text-[#162033] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Começar grátis</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalNode, document.body);
}
