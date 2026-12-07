import { useMemo, useState } from "react";
import {
  ArrowRight,
  Bot,
  Building2,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Users,
} from "lucide-react";
import {
  ECOSYSTEM_TRACKS,
  getItemsByTrack,
  type EcosystemPhoneItem,
  type EcosystemTrackId,
} from "@/lib/escolas/ecosystemPhoneDeckEngine";
import {
  MEASUREMENT_4_INSTRUMENTS,
  MEASUREMENT_4_LENSES,
  type MeasurementLensId,
} from "@/lib/escolas/bnccAndMeasurementEngine";
import EcosystemPhoneCoverflow from "./EcosystemPhoneCoverflow";
import EcosystemPhoneDeepDiveModal from "./EcosystemPhoneDeepDiveModal";
import Measurement4x4Modal from "./Measurement4x4Modal";

const TRACK_ICONS: Record<EcosystemTrackId, typeof GraduationCap> = {
  adolescentes: GraduationCap,
  educadores: Users,
  apps: Smartphone,
};

const LENS_ICONS: Record<MeasurementLensId, typeof UserCheck> = {
  eu: UserCheck,
  nos: HeartHandshake,
  liderancas: Users,
  organizacao: Building2,
};

interface Ecosystem360SectionProps {
  onApplyPilot?: (context: string) => void;
}

export default function Ecosystem360Section({ onApplyPilot }: Ecosystem360SectionProps) {
  const [activeTrackId, setActiveTrackId] = useState<EcosystemTrackId>("adolescentes");
  const [selectedDeepDive, setSelectedDeepDive] = useState<EcosystemPhoneItem | null>(null);
  const [activeLensId, setActiveLensId] = useState<MeasurementLensId>("eu");
  const [measurementModalOpen, setMeasurementModalOpen] = useState(false);

  const activeTrack =
    ECOSYSTEM_TRACKS.find((track) => track.id === activeTrackId) ?? ECOSYSTEM_TRACKS[0];

  const trackItems = useMemo(() => getItemsByTrack(activeTrack.id), [activeTrack.id]);
  const activeLens =
    MEASUREMENT_4_LENSES.find((lens) => lens.id === activeLensId) ?? MEASUREMENT_4_LENSES[0];

  const handleApplyPilot = (context: string) => {
    if (onApplyPilot) {
      onApplyPilot(context);
      return;
    }
    const target = document.getElementById("formulario");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="ecossistema"
      aria-labelledby="ecossistema-heading"
      className="py-20 lg:py-24 bg-[#F5F1E8] dark:bg-[#141A28] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho Editorial Preservado */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D71765] dark:text-[#F472B6] mb-3">
              Diferencial Exclusivo · Ecossistema Integrado
            </p>
            <h2
              id="ecossistema-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-[#162033] dark:text-[#F6F2EB] leading-[1.08] [text-wrap:balance]"
            >
              Não é um curso isolado. É um ecossistema para alunos, educadores e gestão.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
              Explore na palma da mão cada módulo do curso de{" "}
              <strong className="text-[#162033] dark:text-white">
                Ciência do Bem-Estar para Adolescentes (5 Módulos)
              </strong>
              , a formação completa em{" "}
              <strong className="text-[#162033] dark:text-white">
                Formação em Ciência da Felicidade (7 Módulos Formativos) para educadores e equipe
              </strong>{" "}
              e nossos{" "}
              <strong className="text-[#162033] dark:text-white">
                Agentes do Estúdio IA + mensuração 4×4 com base NR-1 (+3.000 artigos)
              </strong>
              .
            </p>
          </div>
        </div>

        {/* Seletor Interativo de Trilhas (Segmented Control Limpo, Zero Pill Clutter) */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div
            role="tablist"
            aria-label="Trilhas do Ecossistema em Smartphones"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#EAE3D7]/90 dark:bg-[#1B2336] border border-[#DDD5C7] dark:border-[#273043]"
          >
            {ECOSYSTEM_TRACKS.map((track) => {
              const Icon = TRACK_ICONS[track.id];
              const isSelected = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTrackId(track.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] ${
                    isSelected
                      ? "bg-white dark:bg-[#111622] text-[#162033] dark:text-white shadow-sm"
                      : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                  }`}
                >
                  <Icon
                    className="w-4 h-4 shrink-0"
                    style={{ color: isSelected ? track.accentHex : undefined }}
                    aria-hidden="true"
                  />
                  <span>{track.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 max-w-md leading-relaxed">
            <strong className="font-semibold text-[#162033] dark:text-white">
              {activeTrack.audience}:
            </strong>{" "}
            {activeTrack.description}
          </p>
        </div>

        {/* Palco 3D Coverflow em Smartphones Brancos */}
        <EcosystemPhoneCoverflow
          items={trackItems}
          trackLabel={activeTrack.label}
          onSelectDeepDive={setSelectedDeepDive}
        />

        {/* Faixa Touch Compacta: Inteligência de Mensuração 4×4 (Modelo VitalOS + Agentes do Estúdio IA) */}
        <div
          data-testid="measurement-4x4-touch-strip"
          className="mt-10 rounded-3xl bg-white dark:bg-[#171F30] border border-[#E2DACB] dark:border-[#273043] overflow-hidden shadow-sm"
        >
          <div
            aria-hidden="true"
            className="h-1 w-full"
            style={{
              background:
                "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 28%, #FFBD0C 54%, #FEA917 76%, #D71765 100%)",
            }}
          />

          <div className="p-5 sm:p-6 lg:p-7">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#EFEAE0] dark:border-[#242D3F]">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF] inline-flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Estúdio IA para Professores + Mensuração 4×4 (Modelo VitalOS)</span>
                </p>
                <h3 className="text-lg sm:text-xl font-display font-bold text-[#162033] dark:text-white mt-1 leading-snug">
                  4 Instrumentos Científicos (FIB Escolar, PERMA+V, NR-1 e VIA) cruzados em 4 lentes
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setMeasurementModalOpen(true)}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#162033] hover:bg-[#0B6E75] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Abrir Matriz 4×4 &amp; Estúdio IA</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* 4 Lentes Interativas em formato compacto (sem aumentar altura da página) */}
            <div className="mt-5 grid lg:grid-cols-12 gap-5 items-center">
              <div
                role="tablist"
                aria-label="Lentes da Matriz 4×4 VitalOS"
                className="lg:col-span-5 grid grid-cols-2 gap-2.5"
              >
                {MEASUREMENT_4_LENSES.map((lens) => {
                  const Icon = LENS_ICONS[lens.id];
                  const isActive = lens.id === activeLens.id;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveLensId(lens.id)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
                        isActive
                          ? "bg-[#162033] text-white border-[#162033] shadow-xs dark:bg-[#F6F2EB] dark:text-[#162033]"
                          : "bg-[#FAF9F5] dark:bg-[#121826] text-[#162033] dark:text-slate-200 border-[#E6DFD2] dark:border-[#263046] hover:border-[#0B6E75]"
                      }`}
                    >
                      <Icon
                        className="w-4 h-4 shrink-0"
                        style={{ color: isActive ? "#00C2CB" : lens.accentHex }}
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] opacity-75">{lens.order}</span>
                        <span className="block font-display font-bold text-xs sm:text-sm truncate">
                          {lens.title}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 rounded-2xl bg-[#FAF9F5] dark:bg-[#121826] border border-[#EAE3D7] dark:border-[#252E42] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-display font-bold text-sm text-[#162033] dark:text-white">
                      {activeLens.title} · {activeLens.subtitle}
                    </span>
                  </div>
                  <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    <strong className="text-[#162033] dark:text-white">Agentes do Estúdio IA:</strong>{" "}
                    {activeLens.aiStudioAction}
                  </p>
                  <p className="text-[11px] font-mono text-[#0B6E75] dark:text-[#2DD4BF] font-semibold">
                    Instrumentos ativos:{" "}
                    {activeLens.instruments
                      .map(
                        (id) =>
                          MEASUREMENT_4_INSTRUMENTS.find((item) => item.id === id)?.shortName ?? id,
                      )
                      .join(" · ")}
                  </p>
                </div>
              </div>
            </div>

            {/* Resumo Institucional Compacto (16 experiências · 10 Competências BNCC · LGPD Art. 14) */}
            <div className="mt-5 pt-4 border-t border-[#EFEAE0] dark:border-[#242D3F] grid sm:grid-cols-3 gap-4 text-xs text-[#4A5568] dark:text-slate-300">
              <p>
                <strong className="text-[#162033] dark:text-white">16 experiências integradas:</strong>{" "}
                5 Módulos Jovens + 7 Módulos Educadores + 4 soluções digitais e Agentes IA.
              </p>
              <p>
                <strong className="text-[#162033] dark:text-white">BNCC 10/10 &amp; NR-1:</strong>{" "}
                Aderência às 10 Competências da BNCC e +3.000 artigos para GRO/PGR 2026.
              </p>
              <p className="flex items-start gap-1.5">
                <ShieldCheck
                  className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#162033] dark:text-white">LGPD Art. 14 &amp; k ≥ 5:</strong>{" "}
                  Alinhado à direção escolar com sigilo estatístico absoluto.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Deep-Dive: Neuroaprendizagem + Neuromarketing Ético de Alta Conversão */}
      <EcosystemPhoneDeepDiveModal
        item={selectedDeepDive}
        onClose={() => setSelectedDeepDive(null)}
        onApplyPilot={handleApplyPilot}
      />

      {/* Modal Matriz 4×4 VitalOS + Agentes do Estúdio IA */}
      <Measurement4x4Modal
        open={measurementModalOpen}
        initialLensId={activeLensId}
        onClose={() => setMeasurementModalOpen(false)}
        onApplyPilot={handleApplyPilot}
      />
    </section>
  );
}
