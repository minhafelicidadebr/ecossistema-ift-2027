import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  BookOpen,
  Briefcase,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  Scale,
  Search,
  ShieldCheck,
} from "lucide-react";
import { resolveEvidences } from "@/curso/data/contentResolver";
import {
  ACADEMIC_OPEN_RESOURCES,
  CANONICAL_EVIDENCE_RECORDS,
  DRIVER_DOMAINS_AUTHORIAL,
  LEGAL_RIGHTS_ANCHORS,
  TIER1_ACADEMIC_EXPANSION,
  getCausalStageLabelPtBr,
} from "@/lib/knowledge";

interface EvidenceExplorerProps {
  moduleId: string;
}

type LevelFilter = "all" | "N1" | "N2" | "N3" | "paa" | "recursos" | "modulo";

const OPEN_RESOURCE_FORMAT_LABELS: Record<
  "curso_aberto" | "observatorio_dados" | "guia_institucional" | "palestra_academica",
  string
> = {
  curso_aberto: "Curso Aberto",
  observatorio_dados: "Observatório de Dados",
  guia_institucional: "Guia Institucional",
  palestra_academica: "Palestra Acadêmica",
};

function inferAxisFromModuleId(moduleId: string): number {
  const match = moduleId.match(/(?:^m|axis-|eixo-)([1-7])/i);
  if (match) return Number(match[1]);
  const firstDigit = moduleId.match(/[1-7]/);
  return firstDigit ? Number(firstDigit[0]) : 1;
}

const EvidenceExplorer = ({ moduleId }: EvidenceExplorerProps) => {
  const moduleEvidences = resolveEvidences(moduleId);
  const axisNumber = useMemo(() => inferAxisFromModuleId(moduleId), [moduleId]);
  const [query, setQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("all");

  const canonicalAxisRecords = useMemo(() => {
    const merged = [
      ...TIER1_ACADEMIC_EXPANSION.filter((r) =>
        r.axisNumbers.includes(axisNumber)
      ),
      ...CANONICAL_EVIDENCE_RECORDS.filter((r) =>
        r.axisNumbers.includes(axisNumber)
      ),
    ];
    const seen = new Set<string>();
    return merged.filter((r) => {
      if (seen.has(r.code)) return false;
      seen.add(r.code);
      return true;
    });
  }, [axisNumber]);

  const axisOpenResources = useMemo(
    () =>
      ACADEMIC_OPEN_RESOURCES.filter((r) => r.axisNumbers.includes(axisNumber)),
    [axisNumber]
  );

  const legalNorms = useMemo(
    () =>
      axisNumber === 5
        ? LEGAL_RIGHTS_ANCHORS.filter((l) => l.axisNumbers.includes(axisNumber))
        : [],
    [axisNumber]
  );

  const driverDomains = useMemo(
    () =>
      axisNumber === 6
        ? DRIVER_DOMAINS_AUTHORIAL.filter((d) =>
            d.axisNumbers.includes(axisNumber)
          )
        : [],
    [axisNumber]
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCanonical = useMemo(() => {
    if (levelFilter === "modulo" || levelFilter === "recursos") return [];
    return canonicalAxisRecords.filter((rec) => {
      if (levelFilter === "N1" || levelFilter === "N2" || levelFilter === "N3") {
        if (rec.evidenceLevel !== levelFilter) return false;
      }
      if (levelFilter === "paa" && !rec.paaCautionNote) return false;
      if (!normalizedQuery) return true;
      const haystack =
        `${rec.code} ${rec.title} ${rec.authors} ${rec.venue} ${rec.findingPtBr} ${rec.usageAndLimitPtBr}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [canonicalAxisRecords, levelFilter, normalizedQuery]);

  const filteredOpenResources = useMemo(() => {
    if (levelFilter !== "all" && levelFilter !== "recursos") return [];
    return axisOpenResources.filter((res) => {
      if (!normalizedQuery) return true;
      const haystack =
        `${res.code} ${res.titlePtBr} ${res.institution} ${res.format} ${res.summaryPtBr} ${res.keywords.join(" ")}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [axisOpenResources, levelFilter, normalizedQuery]);

  const filteredModule = useMemo(() => {
    if (
      levelFilter === "N1" ||
      levelFilter === "N2" ||
      levelFilter === "N3" ||
      levelFilter === "paa" ||
      levelFilter === "recursos"
    ) {
      return [];
    }
    return moduleEvidences.filter((e) => {
      if (!normalizedQuery) return true;
      return `${e.title} ${e.source} ${e.category} ${e.detail}`
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [moduleEvidences, levelFilter, normalizedQuery]);

  const filterButtons: { id: LevelFilter; label: string }[] = [
    { id: "all", label: "Todas" },
    { id: "N1", label: "N1" },
    { id: "N2", label: "N2" },
    { id: "N3", label: "N3" },
    { id: "paa", label: "Notas PAA" },
    { id: "recursos", label: "Cursos Abertos" },
    { id: "modulo", label: "Módulo" },
  ];

  const totalShown =
    filteredCanonical.length +
    filteredOpenResources.length +
    filteredModule.length;

  return (
    <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
      <div className="p-5 border-b border-border space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0F766E]/10 dark:bg-[#2DD4BF]/12 text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-foreground">
                Explorador de Evidências Científicas &amp; Cursos Abertos
              </h3>
              <p className="text-xs text-muted-foreground">
                Estudos mais citados do Pilar 0{axisNumber}, nível de evidência, notas metodológicas e universidades parceiras
              </p>
            </div>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
            {totalShown} resultados
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar evidências por autor, estudo, código, universidade ou tema..."
              className="w-full min-h-[40px] pl-10 pr-4 py-2 rounded-xl bg-muted text-sm font-body outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-muted/60 border border-border">
            {filterButtons.map((btn) => {
              const active = levelFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLevelFilter(btn.id)}
                  className={`min-h-[34px] px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-5 space-y-5 max-h-[680px] overflow-y-auto">
        {filteredCanonical.length > 0 && (
          <div className="space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Estudos Verificados &amp; Tier-1 Mais Citados · Eixo 0{axisNumber}
            </p>
            {filteredCanonical.map((rec, i) => (
              <motion.article
                key={rec.id}
                className="p-4 rounded-xl border border-border bg-muted/20 space-y-2.5"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.03, 0.2) }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                  <span>
                    <strong className="text-[#0F766E] dark:text-[#2DD4BF]">
                      {rec.code}
                    </strong>{" "}
                    · {rec.evidenceLevel} · {rec.year} ·{" "}
                    {getCausalStageLabelPtBr(rec.causalStage)} · PERMA{" "}
                    {rec.permaPillars.join("/")}
                  </span>
                  <a
                    href={rec.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-sans font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                  >
                    Fonte oficial
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <h4 className="font-heading font-bold text-sm text-foreground">
                  {rec.title}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {rec.authors} — {rec.venue}
                </p>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  {rec.findingPtBr}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <strong className="font-semibold text-foreground">
                    Escopo e limite:
                  </strong>{" "}
                  {rec.usageAndLimitPtBr}
                </p>
                {rec.paaCautionNote && (
                  <div className="rounded-lg border border-amber-500/30 bg-amber-500/8 p-2.5 flex items-start gap-2 text-xs text-foreground leading-relaxed">
                    <AlertTriangle
                      className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{rec.paaCautionNote}</span>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        )}

        {filteredOpenResources.length > 0 && (
          <div className="space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground inline-flex items-center gap-1.5">
              <GraduationCap
                className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]"
                aria-hidden="true"
              />
              Plataformas Acadêmicas &amp; Recursos Abertos · Eixo 0{axisNumber}
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {filteredOpenResources.map((res) => (
                <article
                  key={res.id}
                  className="p-4 rounded-xl border border-border bg-muted/20 flex flex-col justify-between gap-2.5"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                      <span>
                        <strong className="text-[#0F766E] dark:text-[#2DD4BF]">
                          {res.code}
                        </strong>{" "}
                        · {res.institution} · PERMA {res.permaPillars.join("/")}
                      </span>
                      <a
                        href={res.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-sans font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline shrink-0"
                      >
                        Acessar
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                    <h4 className="font-heading font-bold text-sm text-foreground leading-snug">
                      {res.titlePtBr}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {res.summaryPtBr}
                    </p>
                  </div>
                  <p className="text-[11px] text-foreground/80 border-t border-border/60 pt-2 leading-relaxed">
                    <strong className="font-semibold">
                      {OPEN_RESOURCE_FORMAT_LABELS[res.format]}:
                    </strong>{" "}
                    <span className="text-muted-foreground">
                      {res.learningBridgePtBr}
                    </span>
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {legalNorms.length > 0 && levelFilter !== "modulo" && levelFilter !== "recursos" && (
          <div className="space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground inline-flex items-center gap-1.5">
              <Scale className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
              Marcos Jurídicos Auditados (D01–D04)
            </p>
            {legalNorms.map((norm) => (
              <div
                key={norm.id}
                className="p-4 rounded-xl border border-border bg-muted/20 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                  <span>
                    <strong className="text-[#0F766E] dark:text-[#2DD4BF]">{norm.code}</strong> ·{" "}
                    {norm.year}
                  </span>
                  <a
                    href={norm.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-sans font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                  >
                    Documento oficial
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <h4 className="font-heading font-bold text-sm text-foreground">{norm.titlePtBr}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{norm.summaryPtBr}</p>
                <p className="text-xs text-amber-700 dark:text-amber-300 leading-relaxed">
                  Trava PAA: {norm.mandatoryPaaRulePtBr}
                </p>
              </div>
            ))}
          </div>
        )}

        {driverDomains.length > 0 && levelFilter !== "modulo" && levelFilter !== "recursos" && (
          <div className="space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground inline-flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
              Domínios DRIVER (Síntese Autoral · CC BY-NC-ND 4.0) & NR-1
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {driverDomains.map((dom) => (
                <div
                  key={dom.id}
                  className="p-3.5 rounded-xl border border-border bg-muted/20 space-y-1.5"
                >
                  <p className="font-mono text-[11px] text-[#0F766E] dark:text-[#2DD4BF] font-semibold">
                    {dom.code} · {dom.originalDomainEn}
                  </p>
                  <h4 className="font-heading font-bold text-sm text-foreground">{dom.namePtBr}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {dom.nr1BridgePtBr}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {filteredModule.length > 0 && (
          <div className="space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Destaques Empíricos do Módulo
            </p>
            {filteredModule.map((e, i) => (
              <motion.div
                key={e.title}
                className="p-4 rounded-xl border border-border hover:shadow-card transition-shadow"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.04, 0.2) }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                      {e.category}
                    </p>
                    <h4 className="font-heading font-bold mt-1 text-foreground">{e.title}</h4>
                    <p className="text-sm text-muted-foreground font-body mt-1">{e.detail}</p>
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <FlaskConical className="h-3 w-3" aria-hidden="true" />
                        {e.source}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3 w-3" aria-hidden="true" />
                        {e.institution}
                      </span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-2xl font-display font-bold tabular-nums text-primary">
                      {e.stat}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {totalShown === 0 && (
          <p className="text-center text-muted-foreground text-sm py-8">
            Nenhuma evidência encontrada para o filtro informado.
          </p>
        )}
      </div>
    </div>
  );
};

export default EvidenceExplorer;
