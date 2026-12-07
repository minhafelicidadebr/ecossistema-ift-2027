import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookMarked,
  Building2,
  CheckCircle2,
  Compass,
  Info,
  Layers,
  Lock,
  Network,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  buildStudioRecommendations,
  DEMO_PILOT_TENANT,
  EDUCATOR_DEMO_IDENTITIES,
  getSafeCohortsForEducator,
  type EducatorDemoIdentity,
  type PsychometricTier,
  type SchoolCohortScope,
  type ScientificInstrumentId,
  type StudioActionRecommendation,
} from "@/lib/estudio-educador/schoolIntelligenceEngine";

import professoraAvatar from "@/assets/images/reel_cena1_apresentadora_1796505845425.jpg";
import coordenadorAvatar from "@/assets/images/conn_char_professor_1795873760621.jpg";
import gestoraAvatar from "@/assets/images/escolas_reel_diretora_abertura_1796511467817.jpg";

const AVATAR_BY_KEY: Record<EducatorDemoIdentity["avatarKey"], string> = {
  professora: professoraAvatar,
  coordenador: coordenadorAvatar,
  gestora: gestoraAvatar,
};

const INSTRUMENT_FILTERS: ReadonlyArray<{
  readonly id: ScientificInstrumentId | "TODOS";
  readonly label: string;
}> = [
  { id: "TODOS", label: "Todos" },
  { id: "PERMA_V", label: "PERMA+V" },
  { id: "FIB_T", label: "FIB-T" },
  { id: "COPSOQ_II", label: "COPSOQ II" },
  { id: "VIA", label: "Forças VIA" },
  { id: "NR1", label: "NR-1" },
];

function getTierStyles(tier: PsychometricTier): {
  barClass: string;
  textClass: string;
  dotClass: string;
} {
  switch (tier) {
    case "fraco":
      return {
        barClass: "bg-[#C81E62]",
        textClass: "text-[#B41958] dark:text-rose-400",
        dotClass: "bg-[#C81E62]",
      };
    case "medio":
      return {
        barClass: "bg-[#D96B16]",
        textClass: "text-[#B45309] dark:text-amber-400",
        dotClass: "bg-[#D96B16]",
      };
    case "bom":
      return {
        barClass: "bg-[#0F766E]",
        textClass: "text-[#0F766E] dark:text-[#2DD4BF]",
        dotClass: "bg-[#0F766E]",
      };
    case "muito_bom":
      return {
        barClass: "bg-[#15803D]",
        textClass: "text-[#15803D] dark:text-emerald-400",
        dotClass: "bg-[#15803D]",
      };
  }
}

function getInterventionLayerLabel(
  layer: StudioActionRecommendation["interventionLayer"],
): { label: string; toneClass: string } {
  switch (layer) {
    case "ambiente_primeiro_nr1":
      return {
        label: "Ambiente & Organização Primeiro · NR-1",
        toneClass: "text-[#B41958] dark:text-rose-400",
      };
    case "ponte_familia_comunidade":
      return {
        label: "Ponte Família–Escola & Comunidade",
        toneClass: "text-[#0E7490] dark:text-cyan-400",
      };
    case "acao_pedagogica_turma":
      return {
        label: "Ação Pedagógica de Sala & Mural",
        toneClass: "text-[#0F766E] dark:text-[#2DD4BF]",
      };
  }
}

interface EducatorSchoolIntelligencePanelProps {
  onApplyRecommendation: (rec: StudioActionRecommendation) => void;
}

export function EducatorSchoolIntelligencePanel({
  onApplyRecommendation,
}: EducatorSchoolIntelligencePanelProps) {
  const [activeIdentityId, setActiveIdentityId] = useState<string>(
    EDUCATOR_DEMO_IDENTITIES[0].id,
  );
  const [selectedScope, setSelectedScope] = useState<SchoolCohortScope>("turma_9a");
  const [instrumentFilter, setInstrumentFilter] = useState<ScientificInstrumentId | "TODOS">(
    "TODOS",
  );
  const [xaiModalRec, setXaiModalRec] = useState<StudioActionRecommendation | null>(null);
  const [lastAppliedId, setLastAppliedId] = useState<string | null>(null);

  const activeIdentity = useMemo(
    () =>
      EDUCATOR_DEMO_IDENTITIES.find((id) => id.id === activeIdentityId) ??
      EDUCATOR_DEMO_IDENTITIES[0],
    [activeIdentityId],
  );

  const safeCohorts = useMemo(
    () => getSafeCohortsForEducator(activeIdentity),
    [activeIdentity],
  );

  // Keep selectedScope valid whenever RBAC identity switches
  const resolvedScope: SchoolCohortScope = useMemo(() => {
    if (safeCohorts.some((c) => c.scopeId === selectedScope)) {
      return selectedScope;
    }
    return safeCohorts[0]?.scopeId ?? "turma_9a";
  }, [safeCohorts, selectedScope]);

  const { cohort, recommendations } = useMemo(
    () =>
      buildStudioRecommendations({
        identity: activeIdentity,
        scopeId: resolvedScope,
        instrumentFilter,
        schoolName: DEMO_PILOT_TENANT.schoolName,
      }),
    [activeIdentity, resolvedScope, instrumentFilter],
  );

  // Escape closes Explainable AI modal cleanly
  useEffect(() => {
    if (!xaiModalRec) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setXaiModalRec(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [xaiModalRec]);

  const handleRoleChange = (nextIdentity: EducatorDemoIdentity) => {
    setActiveIdentityId(nextIdentity.id);
    setInstrumentFilter("TODOS");
    // Choose the most illustrative default cohort for each role
    if (nextIdentity.role === "gestor_escolar") {
      setSelectedScope("equipe_nr1");
    } else if (nextIdentity.role === "coordenador") {
      setSelectedScope("escola_inteira");
    } else {
      setSelectedScope("turma_9a");
    }
  };

  const handleApply = (rec: StudioActionRecommendation) => {
    setLastAppliedId(rec.id);
    setXaiModalRec(null);
    onApplyRecommendation(rec);
  };

  const activeAvatarSrc = AVATAR_BY_KEY[activeIdentity.avatarKey];

  return (
    <section
      id="radar-escolar"
      aria-labelledby="radar-escolar-heading"
      data-testid="educator-school-intelligence-panel"
      className="space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E5DEC9] dark:border-slate-800 pb-5">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
            Camada 01 · Radar de Inteligência Escolar & Gestão de Conhecimento
          </p>
          <h2
            id="radar-escolar-heading"
            className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight [text-wrap:balance]"
          >
            Crie materiais orientados pelos indicadores reais da sua escola — com privacidade total
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Os diagnósticos anônimos (<strong>PERMA+V, FIB-T, COPSOQ II, Forças VIA e NR-1</strong>)
            orientam qual aula, infográfico ou podcast faz mais diferença agora. Clique no botão{" "}
            <strong>“i”</strong> de qualquer sugestão para auditar a ciência por trás da recomendação.
          </p>
        </div>

        <div className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2 shrink-0">
          <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
          <span className="font-mono tabular-nums font-semibold">
            k ≥ {DEMO_PILOT_TENANT.minKAnonymity} · LGPD Art. 14 · RBAC Ativo
          </span>
        </div>
      </div>

      {/* 1. Educator Identity & Multi-Tenant Governance Strip */}
      <div
        data-testid="educator-identity-bar"
        className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 overflow-hidden"
      >
        <div
          className="h-1 w-full bg-gradient-to-r from-[#0F766E] via-[#D96B16] to-[#C81E62]"
          aria-hidden="true"
        />
        <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Portrait + Educator & School Tenant Metadata */}
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            <img
              src={activeAvatarSrc}
              alt={`Foto de ${activeIdentity.name}`}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover object-top border border-[#DFD7C8] dark:border-slate-700 shrink-0"
            />
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3
                  data-testid="active-educator-name"
                  className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white"
                >
                  {activeIdentity.name}
                </h3>
                <span className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                  {activeIdentity.roleLabel}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="inline-flex items-center gap-1 font-semibold text-[#0F172A] dark:text-slate-100">
                  <Building2 className="w-3.5 h-3.5 text-[#D96B16]" aria-hidden="true" />
                  <span>{DEMO_PILOT_TENANT.schoolName}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{DEMO_PILOT_TENANT.municipality}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{activeIdentity.department}</span>
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {activeIdentity.permissionSummary}
              </p>
            </div>
          </div>

          {/* Interactive RBAC Demo Role Switcher */}
          <div className="space-y-1.5 shrink-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              Simular visão por perfil (RBAC)
            </p>
            <div
              role="group"
              aria-label="Simular perfil de acesso escolar"
              className="inline-flex flex-wrap rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#E5DEC9] dark:border-slate-700 p-1 gap-1"
            >
              {EDUCATOR_DEMO_IDENTITIES.map((identity) => {
                const isActive = identity.id === activeIdentity.id;
                const shortRole =
                  identity.role === "docente"
                    ? "Professora"
                    : identity.role === "coordenador"
                      ? "Coordenador"
                      : "Gestora NR-1";
                return (
                  <button
                    key={identity.id}
                    type="button"
                    data-testid={`rbac-switch-${identity.role}`}
                    aria-pressed={isActive}
                    onClick={() => handleRoleChange(identity)}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#0F766E] text-white shadow-xs"
                        : "text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white"
                    }`}
                  >
                    {shortRole}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quiet Federated Hubs Metadata Strip (Typographic, zero pill clutter) */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#FAF8F3] dark:bg-[#0B1220] border-t border-[#EFE9DC] dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Network className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>Hubs Federados Conectados:</span>
            <span className="text-slate-700 dark:text-slate-200 font-semibold">
              {DEMO_PILOT_TENANT.activeHubs.join(" · ")}
            </span>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Tenant {DEMO_PILOT_TENANT.networkLabel}
          </span>
        </div>
      </div>

      {/* 2. Scope & Scientific Instrument Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Allowed Scopes for Current RBAC Role */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
            Recorte Escolar Permitido ({safeCohorts.length})
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Selecionar turma ou recorte escolar">
            {safeCohorts.map((c) => {
              const isSelected = c.scopeId === resolvedScope;
              return (
                <button
                  key={c.scopeId}
                  type="button"
                  data-testid={`scope-btn-${c.scopeId}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedScope(c.scopeId)}
                  className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] border-[#0F172A] dark:border-white"
                      : "bg-white dark:bg-[#111B30] text-slate-700 dark:text-slate-200 border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E]"
                  }`}
                >
                  {c.suppressedByKAnonymity && (
                    <Lock className="w-3 h-3 opacity-80" aria-hidden="true" />
                  )}
                  <span>{c.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scientific Instrument Filter */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
            Instrumento Científico
          </p>
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filtrar indicadores por instrumento científico"
          >
            {INSTRUMENT_FILTERS.map((inst) => {
              const isSelected = instrumentFilter === inst.id;
              return (
                <button
                  key={inst.id}
                  type="button"
                  data-testid={`instrument-filter-${inst.id}`}
                  aria-pressed={isSelected}
                  onClick={() => setInstrumentFilter(inst.id)}
                  className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#0F766E] text-white border-[#0F766E]"
                      : "bg-[#FAF8F3] dark:bg-[#0B1220] text-slate-600 dark:text-slate-300 border-[#E5DEC9] dark:border-slate-700 hover:border-[#0F766E]"
                  }`}
                >
                  {inst.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Cohort Snapshot: Either k ≥ 5 Privacy Shield OR Aggregated Indicators + Recommendations */}
      {cohort?.suppressedByKAnonymity ? (
        <div
          data-testid="k-anonymity-suppression-card"
          role="status"
          className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#DFD7C8] dark:border-slate-700 p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-5"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#0F766E]/10 dark:bg-[#0F766E]/25 flex items-center justify-center shrink-0">
            <Lock className="w-6 h-6 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
          </div>
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
              Barreira de Privacidade Ativada · k-Anonimato (k ≥ {DEMO_PILOT_TENANT.minKAnonymity})
            </p>
            <h3 className="font-editorial text-xl font-bold text-[#0F172A] dark:text-white">
              {cohort.label} — Dados Ocultados para Proteção de Menores
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {cohort.suppressionReason}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
              Selecione outro recorte acima (como <strong>9º Ano A</strong> ou{" "}
              <strong>8º Ano B</strong>) para visualizar recomendações de aula baseadas em dados
              estatisticamente seguros.
            </p>
          </div>
        </div>
      ) : cohort ? (
        <div className="space-y-6">
          {/* Aggregated Indicators Strip (Régua 0-100 · 4 Faixas) */}
          <div className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE9DC] dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white">
                  {cohort.label}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 inline-flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="inline-flex items-center gap-1 font-medium text-slate-700 dark:text-slate-200 tabular-nums">
                    <Users className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                    <span>n = {cohort.respondentsN} respostas anônimas</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{cohort.lastCollectionLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>Régua comum 0–100 (Fraco · Médio · Bom · Muito Bom)</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {cohort.indicators.map((ind) => {
                const styles = getTierStyles(ind.tier);
                const isUp = ind.deltaPreviousCycle >= 0;
                return (
                  <div
                    key={ind.id}
                    className="rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#EFE9DC] dark:border-slate-800 p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-[#0F172A] dark:text-slate-200">
                        {ind.instrumentLabel} · {ind.dimensionCode}
                      </span>
                      <span
                        className={`inline-flex items-center gap-0.5 font-semibold tabular-nums ${
                          isUp
                            ? "text-[#15803D] dark:text-emerald-400"
                            : "text-[#B41958] dark:text-rose-400"
                        }`}
                      >
                        {isUp ? (
                          <TrendingUp className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <TrendingDown className="w-3 h-3" aria-hidden="true" />
                        )}
                        {isUp ? `+${ind.deltaPreviousCycle}` : ind.deltaPreviousCycle} pts
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-[#0F172A] dark:text-white leading-snug min-h-[2.25rem]">
                      {ind.dimensionLabel}
                    </p>

                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-editorial text-2xl font-bold text-[#0F172A] dark:text-white tabular-nums">
                        {ind.score0to100}
                        <span className="text-xs font-sans font-normal text-slate-400">/100</span>
                      </span>
                      <span className={`text-[11px] font-semibold ${styles.textClass}`}>
                        {ind.tierLabel.split(" · ")[0]}
                      </span>
                    </div>

                    <div
                      className="h-1.5 w-full rounded-full bg-[#E5DEC9] dark:bg-slate-800 overflow-hidden"
                      aria-hidden="true"
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${styles.barClass}`}
                        style={{ width: `${ind.score0to100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Actionable Studio Recommendations Grid */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-editorial text-xl font-bold text-[#0F172A] dark:text-white">
                Recomendações Pedagógicas & Mídias Prioritárias para Criar Agora
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Ordenadas automaticamente por prioridade científica
              </span>
            </div>

            {recommendations.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 p-6 text-center space-y-2">
                <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                  Nenhum indicador deste instrumento no recorte selecionado.
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Clique em <strong>“Todos”</strong> no filtro de instrumentos para ver todas as
                  recomendações disponíveis para {cohort.shortLabel}.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {recommendations.map((rec) => {
                  const tierStyle = getTierStyles(rec.tier);
                  const layerMeta = getInterventionLayerLabel(rec.interventionLayer);
                  const isRecentlyApplied = lastAppliedId === rec.id;

                  return (
                    <article
                      key={rec.id}
                      data-testid={`radar-recommendation-card-${rec.id}`}
                      className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 hover:border-[#0F766E]/60 p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors"
                    >
                      <div className="space-y-3.5">
                        {/* Top Metadata Row + Discrete XAI "i" Button */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1 min-w-0">
                            <p className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${layerMeta.toneClass}`}>
                              {layerMeta.label}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                              {rec.instrumentLabel} ({rec.indicatorCode}) ·{" "}
                              <strong className={tierStyle.textClass}>{rec.score0to100}/100</strong>{" "}
                              · {rec.tierLabel}
                            </p>
                          </div>

                          <button
                            type="button"
                            data-testid={`xai-info-btn-${rec.id}`}
                            onClick={() => setXaiModalRec(rec)}
                            title="Entenda por que esta recomendação apareceu (IA Explicável)"
                            aria-label={`Explicação científica e auditoria da recomendação: ${rec.actionTitle}`}
                            className="w-8 h-8 rounded-full border border-[#D4CBB8] dark:border-slate-700 bg-[#FAF8F3] dark:bg-[#0B1220] hover:border-[#0F766E] hover:text-[#0F766E] dark:hover:text-[#2DD4BF] text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                          >
                            <Info className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        {/* Title & Executive Rationale */}
                        <div className="space-y-2">
                          <h4 className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                            {rec.actionTitle}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {rec.executiveSummary}
                          </p>
                        </div>

                        {/* Recommended Module & Format Metadata */}
                        <div className="pt-3 border-t border-[#EFE9DC] dark:border-slate-800 space-y-1.5 text-xs">
                          <p className="text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" aria-hidden="true" />
                            <span>
                              <strong className="text-[#0F172A] dark:text-white">Formato sugerido:</strong>{" "}
                              {rec.mediaFormatLabel}
                            </span>
                          </p>
                          <p className="text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                            <BookMarked className="w-3.5 h-3.5 text-[#D96B16] dark:text-amber-400 shrink-0" aria-hidden="true" />
                            <span>
                              <strong className="text-[#0F172A] dark:text-white">Módulo vinculado:</strong>{" "}
                              {rec.prefill.moduleLabel}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Footer Actions */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => setXaiModalRec(rec)}
                          className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F766E] dark:hover:text-[#2DD4BF] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Auditar ciência (i)</span>
                        </button>

                        <button
                          type="button"
                          data-testid={`apply-recommendation-btn-${rec.id}`}
                          onClick={() => handleApply(rec)}
                          className="min-h-[42px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          {isRecentlyApplied ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Carregado no Estúdio · Ajustar</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Preparar esta mídia no Estúdio</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      ) : null}

      {/* Explainable AI ("i") Pedagogical & Scientific Governance Modal */}
      {xaiModalRec && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="xai-modal-title"
          data-testid="xai-explanation-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1220]/70 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setXaiModalRec(null);
          }}
        >
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FAF8F3] dark:bg-[#111B30] border border-[#DFD7C8] dark:border-slate-700 shadow-2xl">
            <div
              className="h-1.5 w-full bg-gradient-to-r from-[#0F766E] via-[#D96B16] to-[#C81E62]"
              aria-hidden="true"
            />
            <div className="p-5 sm:p-6 space-y-4">
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#E5DEC9] dark:border-slate-800 pb-3.5">
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                    Transparência & IA Explicável (XAI) · Matriz Científica ARGO 4.0
                  </p>
                  <h3
                    id="xai-modal-title"
                    className="font-editorial text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white leading-snug"
                  >
                    Por que o Estúdio recomendou esta ação?
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {xaiModalRec.actionTitle} · {xaiModalRec.scopeLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setXaiModalRec(null)}
                  aria-label="Fechar explicação científica"
                  className="min-w-[36px] min-h-[36px] rounded-xl bg-white dark:bg-[#0B1220] border border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E] text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* 4 Structured Scientific Audit Blocks (2x2 Desktop Grid for Instant Scannability) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl bg-white dark:bg-[#0B1220] border border-[#E5DEC9] dark:border-slate-800 p-3.5 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#2DD4BF]">
                    01 · Sinal Estatístico & Regra da Matriz
                  </p>
                  <p className="text-xs font-medium text-[#0F172A] dark:text-white leading-relaxed">
                    {xaiModalRec.xai.statisticalSignal}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {xaiModalRec.xai.matrixRule}
                  </p>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#0B1220] border border-[#E5DEC9] dark:border-slate-800 p-3.5 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D96B16] dark:text-amber-400">
                    02 · Guardrails Éticos, LGPD Art. 14 & Privacidade (k ≥ 5)
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                    {xaiModalRec.xai.privacyAndEthicsGuarantee}
                  </p>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#0B1220] border border-[#E5DEC9] dark:border-slate-800 p-3.5 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F172A] dark:text-slate-200">
                    03 · Bibliografia Verificada (Base Canônica PAA v4.0)
                  </p>
                  <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                    {xaiModalRec.xai.scientificReferences.map((ref) => (
                      <li key={ref} className="leading-relaxed">
                        {ref}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#0B1220] border border-[#E5DEC9] dark:border-slate-800 p-3.5 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0E7490] dark:text-cyan-400">
                    04 · Fluxo Federado de Hubs (TocTech) & Impacto
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {xaiModalRec.xai.federatedHubIntegration}
                  </p>
                  <p className="text-xs font-medium text-[#0F172A] dark:text-white leading-relaxed pt-0.5">
                    <strong>Impacto esperado:</strong> {xaiModalRec.xai.expectedPedagogicalOutcome}
                  </p>
                </div>
              </div>

              {/* Modal Footer CTA */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-[#E5DEC9] dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setXaiModalRec(null)}
                  className="min-h-[40px] px-4 rounded-xl border border-[#DFD7C8] dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#0F766E] cursor-pointer"
                >
                  Fechar auditoria
                </button>
                <button
                  type="button"
                  data-testid="xai-modal-apply-btn"
                  onClick={() => handleApply(xaiModalRec)}
                  className="min-h-[42px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Preparar esta mídia no Estúdio</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
