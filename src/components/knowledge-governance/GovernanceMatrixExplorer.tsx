/**
 * Seção 02 · Explorador Interativo da Super Matriz de Intersecção (4 Níveis × 6 Instrumentos)
 *
 * Permite filtrar indicadores por instrumento, pesquisar por tema e alternar instantaneamente
 * entre as 4 faixas (Fraco, Médio, Bom, Muito Bom), exibindo as 4 camadas de orientação,
 * pontes entre instrumentos, força VIA catalisadora, trava ética e referências auditadas.
 */

import { useMemo, useState } from "react";
import { BookOpen, Search, ShieldAlert } from "lucide-react";
import type { MatrixIndicatorNode } from "@/lib/knowledge/superIntersectionMatrixRag";
import {
  CANONICAL_4_TIERS,
  type CanonicalScoreTier,
} from "@/lib/knowledge/psychometricNormalizer";
import {
  getReferencesByCodes,
  type AssessmentInstrumentId,
} from "@/lib/knowledge/scientificBibliographyRegistry";
import { InfoTriggerButton } from "./ScientificPrincipleModal";
import type { ScientificPrincipleId } from "./scientificPrinciplesData";

interface GovernanceMatrixExplorerProps {
  readonly items: readonly MatrixIndicatorNode[];
  readonly onOpenPrinciple: (id: ScientificPrincipleId) => void;
}

const INSTRUMENT_FILTERS: readonly { id: "all" | AssessmentInstrumentId; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "mini_perma_v2", label: "PERMA+V" },
  { id: "fib_t_2020", label: "FIB-T" },
  { id: "fib_cidades_2024", label: "FIB Cidades" },
  { id: "copsoq_ii_media_76", label: "COPSOQ II" },
  { id: "via_efc_24", label: "VIA Forças" },
  { id: "nr1_gro_5x5", label: "NR-1 GRO" },
];

export function GovernanceMatrixExplorer({
  items,
  onOpenPrinciple,
}: GovernanceMatrixExplorerProps) {
  const [instrumentFilter, setInstrumentFilter] = useState<"all" | AssessmentInstrumentId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndicatorId, setSelectedIndicatorId] = useState<string>(items[0]?.id ?? "");
  const [selectedTier, setSelectedTier] = useState<CanonicalScoreTier>("fraco");

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (instrumentFilter !== "all" && item.instrumentId !== instrumentFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.indicatorNamePtBr.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.instrumentShortLabel.toLowerCase().includes(q) ||
        item.crosswalkSummaryPtBr.toLowerCase().includes(q) ||
        item.plainExplanationPtBr.toLowerCase().includes(q)
      );
    });
  }, [items, instrumentFilter, searchQuery]);

  const activeNode =
    filteredItems.find((item) => item.id === selectedIndicatorId) ??
    filteredItems[0] ??
    null;

  const activeTierSpec =
    CANONICAL_4_TIERS.find((t) => t.id === selectedTier) ?? CANONICAL_4_TIERS[0];
  const activePrescription = activeNode ? activeNode.tiers[selectedTier] : null;
  const activeRefs = activePrescription
    ? getReferencesByCodes(activePrescription.evidenceCodes)
    : [];

  return (
    <section id="matriz" className="scroll-mt-24 border-t border-stone-200 py-14">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-amber-800">
            02. Super Matriz de Intersecção &amp; Prescrição em 4 Níveis
          </p>
          <div className="mt-2 flex items-center gap-3">
            <h2 className="font-['Fraunces',serif] text-2xl font-semibold text-stone-900 sm:text-3xl">
              Explore cada indicador de Fraco a Muito Bom
            </h2>
            <InfoTriggerButton
              principleId="scale_4_tiers"
              onOpen={onOpenPrinciple}
              label="Ver como os 6 instrumentos convergem para 4 faixas"
            />
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
            Selecione um instrumento ou busque um tema (como burnout, sono, autonomia ou propósito).
            Para cada faixa de resultado, o sistema entrega a ação imediata, o estudo interativo, a
            trilha nos aplicativos e a medida coletiva de governança.
          </p>
        </div>

        {/* Busca limpa */}
        <div className="relative w-full max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar indicador, NR-1, sono..."
            aria-label="Buscar indicador na matriz"
            className="w-full rounded-lg border border-stone-200 bg-white py-2 pl-9 pr-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
          />
        </div>
      </div>

      {/* Filtros por Instrumento */}
      <div className="mt-6 flex flex-wrap items-center gap-1 rounded-xl border border-stone-200 bg-stone-100/80 p-1">
        {INSTRUMENT_FILTERS.map((filter) => {
          const isActive = instrumentFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setInstrumentFilter(filter.id)}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                isActive
                  ? "bg-white text-stone-900 shadow-sm"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Layout Mestre-Detalhe Limpo (35% lista / 65% inspetor) */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Lista de Indicadores */}
        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-stone-200 bg-white">
            <div className="border-b border-stone-200 px-4 py-3 text-xs font-medium text-stone-500">
              {filteredItems.length} indicador(es) disponível(is)
            </div>
            {filteredItems.length === 0 ? (
              <div className="p-6 text-center text-xs text-stone-500">
                Nenhum indicador encontrado para esse filtro. Limpe a busca para visualizar toda a matriz.
              </div>
            ) : (
              <div className="max-h-[580px] divide-y divide-stone-100 overflow-y-auto">
                {filteredItems.map((item) => {
                  const isSelected = activeNode?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedIndicatorId(item.id)}
                      className={`w-full px-4 py-3.5 text-left transition-colors ${
                        isSelected
                          ? "bg-stone-900 text-white"
                          : "bg-white text-stone-800 hover:bg-stone-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className={`font-mono font-semibold ${
                            isSelected ? "text-amber-300" : "text-amber-800"
                          }`}
                        >
                          {item.code}
                        </span>
                        <span className={isSelected ? "text-stone-300" : "text-stone-500"}>
                          {item.instrumentShortLabel}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs font-semibold leading-snug ${
                          isSelected ? "text-white" : "text-stone-900"
                        }`}
                      >
                        {item.indicatorNamePtBr}
                      </p>
                      <p
                        className={`mt-1 text-[11px] ${
                          isSelected ? "text-stone-300" : "text-stone-500"
                        }`}
                      >
                        {item.polarity === "risk_exposure"
                          ? "Polaridade invertida (exposição ao risco)"
                          : "Polaridade direta (fator protetor)"}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Inspetor do Indicador Selecionado */}
        <div className="lg:col-span-8">
          {activeNode && activePrescription ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
              <div className="border-b border-stone-200 pb-5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500">
                  <span className="font-mono font-semibold text-amber-800">{activeNode.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeNode.instrumentShortLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeNode.domainGroupPtBr}</span>
                </div>
                <h3 className="mt-2 font-['Fraunces',serif] text-xl font-semibold text-stone-900 sm:text-2xl">
                  {activeNode.indicatorNamePtBr}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {activeNode.plainExplanationPtBr}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-stone-500">
                  <strong className="font-semibold text-stone-700">Escala original:</strong>{" "}
                  {activeNode.nativeScaleHintPtBr}
                  <span className="mx-2" aria-hidden="true">·</span>
                  <strong className="font-semibold text-stone-700">Conexões na matriz:</strong>{" "}
                  {activeNode.crosswalkSummaryPtBr}
                </p>
              </div>

              {/* Seletor das 4 Faixas */}
              <div className="mt-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-stone-800">
                    Escolha a faixa de resultado para ver a recomendação orientada:
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {CANONICAL_4_TIERS.map((tier) => {
                    const isSelected = selectedTier === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTier(tier.id)}
                        className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                          isSelected
                            ? "border-stone-900 bg-stone-900 text-white"
                            : "border-stone-200 bg-stone-50/70 text-stone-800 hover:border-stone-400"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold">{tier.shortLabelPtBr}</span>
                          <span
                            className="h-2.5 w-2.5 rounded-xs"
                            style={{ backgroundColor: tier.hexAccent }}
                            aria-hidden="true"
                          />
                        </div>
                        <span
                          className={`mt-1 block font-mono text-[11px] tabular-nums ${
                            isSelected ? "text-stone-300" : "text-stone-500"
                          }`}
                        >
                          {tier.minScore}–{tier.maxScore} pts
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Leitura da Faixa Ativa */}
              <div
                className="mt-6 rounded-xl border border-stone-200 p-4"
                style={{ backgroundColor: activeTierSpec.hexBgSoft }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold" style={{ color: activeTierSpec.hexAccent }}>
                    {activeTierSpec.labelPtBr}
                  </span>
                  <span className="font-mono text-[11px] text-stone-700">
                    NR-1: {activeTierSpec.nr1Equivalent} · {activeTierSpec.nr1DeadlinePtBr}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone-800">
                  {activePrescription.diagnosticNarrativePtBr}
                </p>
              </div>

              {/* 4 Camadas Prescritivas */}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="border-t border-stone-200 pt-3">
                  <p className="text-[11px] font-semibold text-teal-800">
                    Camada 1 · Micro-Prática Imediata ({activePrescription.layer1MicroPractice.durationLabel})
                  </p>
                  <p className="mt-1 text-sm font-semibold text-stone-900">
                    {activePrescription.layer1MicroPractice.titlePtBr}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    {activePrescription.layer1MicroPractice.actionPtBr}
                  </p>
                </div>

                <div className="border-t border-stone-200 pt-3">
                  <p className="text-[11px] font-semibold text-amber-800">
                    Camada 2 · Artigo Científico Interativo &amp; TED
                  </p>
                  <p className="mt-1 text-sm font-semibold text-stone-900">
                    {activePrescription.layer2ScientificContent.interactiveArticleTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    <span className="font-mono font-medium text-stone-800">
                      {activePrescription.layer2ScientificContent.tedCode}
                    </span>
                    {" · "}
                    {activePrescription.layer2ScientificContent.tedTitlePtBr}
                  </p>
                </div>

                <div className="border-t border-stone-200 pt-3">
                  <p className="text-[11px] font-semibold text-stone-800">
                    Camada 3 · Trilhas nos Aplicativos SaaS
                  </p>
                  <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-stone-600">
                    <li>{activePrescription.layer3SaasTrack.app01Module}</li>
                    <li>{activePrescription.layer3SaasTrack.app02Module}</li>
                    <li>{activePrescription.layer3SaasTrack.app03Action}</li>
                  </ul>
                </div>

                <div className="border-t border-stone-200 pt-3">
                  <p className="text-[11px] font-semibold text-red-800">
                    Camada 4 · Ação Coletiva (NR-1 &amp; Oxford DRIVER)
                  </p>
                  <p className="mt-1 text-xs font-medium text-stone-800">
                    {activePrescription.layer4CollectiveNr1Driver.oxfordDriverPillar}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    {activePrescription.layer4CollectiveNr1Driver.collectiveInterventionPtBr}
                  </p>
                  <p className="mt-1.5 text-[11px] text-stone-500">
                    {activePrescription.layer4CollectiveNr1Driver.nr1HierarchyLevel} ·{" "}
                    {activePrescription.layer4CollectiveNr1Driver.suggestedDeadlinePtBr}
                  </p>
                </div>
              </div>

              {/* Força VIA + Trava Ética */}
              <div className="mt-6 grid gap-4 border-t border-stone-200 pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-semibold text-stone-700">
                    Força de Caráter Catalisadora (VIA)
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    {activePrescription.viaCatalystStrength}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-900">
                    <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Limite Ético e Segurança</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    {activePrescription.safetyGuardrailPtBr}
                  </p>
                </div>
              </div>

              {/* Referências desta célula */}
              <div className="mt-5 border-t border-stone-200 pt-4">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-stone-700">
                  <BookOpen className="h-3.5 w-3.5 text-amber-800" aria-hidden="true" />
                  <span>Referências científicas ancorando esta prescrição</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-stone-600">
                  {activeRefs.map((ref) => (
                    <span key={ref.id}>
                      <strong className="font-mono text-stone-900">{ref.code}</strong>{" "}
                      ({ref.authors.split(",")[0]}, {ref.year})
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
              Selecione um indicador ao lado para inspecionar sua matriz completa.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
