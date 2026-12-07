import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Database,
  Download,
  FileText,
  GraduationCap,
  Layers,
  Moon,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
} from "lucide-react";
import logoIcon from "@/assets/logo-mf-icon.png";
import PWAInstallButton from "@/components/pwa/PWAInstallButton";
import {
  AUDIT_METADATA,
  COMMITTEE_DISCIPLINES,
  INFRA_DEEP_DIVES,
  MATURITY_DIMENSIONS,
  ROADMAP_STAGES,
  SAAS_AUDIT_SUPER_PROMPT,
  TOT_BRANCHES,
  TOT_CRITERIA,
  type MaturityDimensionId,
  computeBranchWeightedScore,
  computeOverallMaturity,
  filterRoadmapStages,
  getTotalRoadmapWeeks,
} from "@/lib/saas-audit-report";
import {
  calculateSeatUpgradeProration,
  evaluateDunningStage,
  formatBrlFromCents,
} from "@/lib/saas-billing";
import { buildAdaptivePedagogicalRecommendation } from "@/lib/pedagogical-adaptive";

export default function SaasAuditReportPage() {
  const [selectedBranchId, setSelectedBranchId] = useState<"A" | "B" | "C">("C");
  const [selectedDimensionId, setSelectedDimensionId] =
    useState<MaturityDimensionId>("responsividade");
  const [selectedStageFilter, setSelectedStageFilter] = useState<string>("all");
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [pdfState, setPdfState] = useState<"idle" | "generating" | "done" | "error">("idle");
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === "undefined") return true;
    return document.documentElement.classList.contains("dark");
  });

  // Estado dos simuladores interativos do Laboratório de Verificação para o Comitê
  const [simCurrentSeats, setSimCurrentSeats] = useState(60);
  const [simNewSeats, setSimNewSeats] = useState(120);
  const [simRemainingDays, setSimRemainingDays] = useState(15);
  const [simDaysPastDue, setSimDaysPastDue] = useState(3);
  const [simContributors, setSimContributors] = useState(18);
  const [simCompletionPct, setSimCompletionPct] = useState(38);

  const maturitySummary = useMemo(() => computeOverallMaturity(MATURITY_DIMENSIONS), []);
  const totalWeeks = useMemo(() => getTotalRoadmapWeeks(ROADMAP_STAGES), []);

  const selectedBranch = useMemo(
    () => TOT_BRANCHES.find((b) => b.id === selectedBranchId) ?? TOT_BRANCHES[2],
    [selectedBranchId],
  );

  const selectedDimension = useMemo(
    () => MATURITY_DIMENSIONS.find((d) => d.id === selectedDimensionId) ?? MATURITY_DIMENSIONS[0],
    [selectedDimensionId],
  );

  const visibleStages = useMemo(
    () => filterRoadmapStages(ROADMAP_STAGES, selectedStageFilter),
    [selectedStageFilter],
  );

  const prorationSim = useMemo(
    () =>
      calculateSeatUpgradeProration({
        currentSeats: simCurrentSeats,
        newSeats: simNewSeats,
        unitPricePerSeatCents: 1500,
        remainingCycleDays: simRemainingDays,
        totalCycleDays: 30,
      }),
    [simCurrentSeats, simNewSeats, simRemainingDays],
  );

  const dunningSim = useMemo(
    () =>
      evaluateDunningStage({
        daysPastDue: simDaysPastDue,
        hasActivePreapproval: true,
      }),
    [simDaysPastDue],
  );

  const adaptiveSim = useMemo(
    () =>
      buildAdaptivePedagogicalRecommendation({
        activeContributors: simContributors,
        minimumGroupSize: 5,
        completionRatePct: simCompletionPct,
        averageReflectionStreakDays: simCompletionPct >= 75 ? 4 : 2,
        dominantFocusModule: 2,
      }),
    [simContributors, simCompletionPct],
  );

  const handleToggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // Ignora bloqueio de storage
    }
  };

  const handleDownloadPdf = async () => {
    setPdfState("generating");
    try {
      const { downloadSaasAuditPDF } = await import("@/lib/generate-saas-audit-pdf");
      downloadSaasAuditPDF();
      setPdfState("done");
      window.setTimeout(() => setPdfState("idle"), 4000);
    } catch {
      setPdfState("error");
      window.setTimeout(() => setPdfState("idle"), 4000);
    }
  };

  const handleCopyPrompt = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(SAAS_AUDIT_SUPER_PROMPT);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = SAAS_AUDIT_SUPER_PROMPT;
        textarea.setAttribute("readonly", "true");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 3000);
    } catch {
      setCopiedPrompt(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Barra superior institucional (3 zonas limpas, altura <= 64px) */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm safe-top">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex shrink-0 items-center">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2.5 text-foreground transition-opacity hover:opacity-80"
              aria-label="Voltar ao início do Minha Felicidade"
            >
              <img
                src={logoIcon}
                alt="Minha Felicidade"
                className="h-8 w-8 rounded-md object-contain"
              />
              <span className="font-display text-base font-bold tracking-tight whitespace-nowrap">
                Minha <span className="text-primary">Felicidade</span>
              </span>
            </Link>
          </div>

          <nav
            aria-label="Seções do relatório"
            className="hidden items-center gap-6 text-sm text-muted-foreground lg:flex"
          >
            <a href="#matriz-tot" className="transition-colors hover:text-foreground whitespace-nowrap">
              Árvore ToT
            </a>
            <a href="#maturidade" className="transition-colors hover:text-foreground whitespace-nowrap">
              Maturidade
            </a>
            <a href="#laboratorio" className="transition-colors hover:text-foreground whitespace-nowrap">
              Simuladores
            </a>
            <a href="#infraestrutura" className="transition-colors hover:text-foreground whitespace-nowrap">
              Banco & MP
            </a>
            <a href="#super-prompt" className="transition-colors hover:text-foreground whitespace-nowrap">
              Super Prompt
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <PWAInstallButton alwaysShowGuide compact className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={pdfState === "generating"}
              data-testid="header-download-pdf-btn"
              className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>{pdfState === "generating" ? "Gerando..." : "Baixar PDF"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
        {/* Faixa operacional de status pós-implementação */}
        <div className="mb-10 flex flex-col justify-between gap-3 border-b border-border pb-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs uppercase tracking-widest text-muted-foreground">
            <Link
              to="/escolas"
              className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Portal Escolas
            </Link>
            <span aria-hidden="true">·</span>
            <span>{AUDIT_METADATA.baselineVersion}</span>
            <span aria-hidden="true">·</span>
            <span>{AUDIT_METADATA.reportDateLabel}</span>
          </div>
          <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 lg:shrink-0 lg:text-right">
            Implementação concluída · Pronto para avaliação do Super Comitê
          </p>
        </div>

        {/* Hero Editorial Institucional */}
        <section className="mb-16 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              {AUDIT_METADATA.organizationName} · Dossiê Pós-Implementação
            </p>
            <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              Evolução SaaS Padrão Unicórnio App Store Implementada
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              As 4 ondas aprovadas na Árvore de Pensamentos (ToT) foram entregues no código-fonte:
              blindagem de segurança e Migration #56 no banco Lovable/Supabase, assinatura recorrente
              (preapproval) e proration no Mercado Pago, PWA instalável com 4 ícones PNG e safe areas,
              busca rápida multi-papel (Cmd+K) e motor pedagógico adaptativo com k-anonimato (N ≥ 5).
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={pdfState === "generating"}
                data-testid="hero-download-pdf-btn"
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>
                  {pdfState === "generating"
                    ? "Gerando dossiê em PDF..."
                    : pdfState === "done"
                      ? "PDF baixado com sucesso"
                      : "Baixar Dossiê Pós-Implementação (PDF)"}
                </span>
              </button>

              <a
                href="#super-prompt"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                <FileText className="h-4 w-4 shrink-0 text-primary" />
                <span>Super Prompt p/ Comitê</span>
              </a>

              <PWAInstallButton alwaysShowGuide className="min-h-[44px] px-5 sm:hidden" />
            </div>

            {pdfState === "done" && (
              <p
                role="status"
                className="mt-3 text-xs font-medium text-emerald-600 dark:text-emerald-400"
              >
                Arquivo minha-felicidade-auditoria-saas-tot.pdf gerado com comparativo Antes/Depois
                e anexo do Super Prompt de avaliação.
              </p>
            )}
            {pdfState === "error" && (
              <p role="alert" className="mt-3 text-xs font-medium text-destructive">
                Não foi possível gerar o PDF neste navegador. Tente novamente em instantes.
              </p>
            )}
          </div>

          {/* Quadro síntese numérico Antes vs Agora */}
          <aside className="rounded-lg border border-border bg-card p-6 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Evolução Verificada no Código
            </p>
            <dl className="mt-4 divide-y divide-border text-sm">
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">Baseline anterior</dt>
                <dd className="whitespace-nowrap text-right font-mono tabular-nums text-muted-foreground">
                  {maturitySummary.baselineAverage.toFixed(2)} / 5.0
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">Implementado agora</dt>
                <dd className="whitespace-nowrap text-right font-mono font-bold tabular-nums text-primary">
                  {maturitySummary.currentAverage.toFixed(2)} / 5.0
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">Salto alcançado</dt>
                <dd className="whitespace-nowrap text-right font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                  +{maturitySummary.gainedPoints.toFixed(2)} pts
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">Maior salto</dt>
                <dd className="whitespace-nowrap text-right font-medium tabular-nums text-foreground">
                  Responsividade (+2.2)
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 pt-2.5">
                <dt className="text-muted-foreground">Escopo entregue</dt>
                <dd className="whitespace-nowrap text-right font-semibold tabular-nums text-foreground">
                  4 ondas · {totalWeeks} sem
                </dd>
              </div>
            </dl>
          </aside>
        </section>

        {/* Seção 01 — Matriz de Decisão Árvore de Pensamentos (ToT) */}
        <section id="matriz-tot" className="scroll-mt-24 border-t border-border py-14">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              01 · Método Árvore de Pensamentos (Tree of Thoughts)
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Ramo Estratégico Executado vs. Alternativas
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Comparação ponderada (100%) que justificou a execução do Ramo C, preservando o núcleo
              seguro de banco/RLS enquanto entregava PWA, recorrência Mercado Pago e IA adaptativa.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {TOT_BRANCHES.map((branch) => {
              const score = computeBranchWeightedScore(branch);
              const isSelected = branch.id === selectedBranch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setSelectedBranchId(branch.id)}
                  aria-pressed={isSelected}
                  className={`flex flex-col justify-between rounded-lg border p-5 text-left transition-colors ${
                    isSelected
                      ? "border-primary bg-card"
                      : "border-border bg-card/50 hover:border-foreground/30"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-semibold uppercase tracking-widest ${
                          branch.recommended ? "text-primary" : "text-muted-foreground"
                        }`}
                      >
                        {branch.code}
                      </span>
                      <span className="font-mono text-sm font-bold tabular-nums text-foreground">
                        {score.toFixed(2)} / 5.0
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-foreground">
                      {branch.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {branch.summary}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-border pt-3 text-xs font-medium text-foreground">
                    {branch.verdict}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-lg border border-border bg-card p-6">
            <div className="flex flex-col justify-between gap-2 border-b border-border pb-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Pontuação Ponderada · {selectedBranch.code}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-foreground">
                  {selectedBranch.title}
                </h3>
              </div>
              <p className="font-mono text-xl font-bold tabular-nums text-primary">
                {computeBranchWeightedScore(selectedBranch).toFixed(2)} / 5.00
              </p>
            </div>

            <div className="mt-5 grid gap-6 lg:grid-cols-12">
              <div className="overflow-x-auto lg:col-span-7">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                      <th className="pb-2.5 pr-4 font-medium">Critério de Avaliação</th>
                      <th className="pb-2.5 px-3 text-right font-medium">Peso</th>
                      <th className="pb-2.5 pl-3 text-right font-medium">Nota</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {TOT_CRITERIA.map((criterion) => {
                      const score = selectedBranch.scores[criterion.id] ?? 0;
                      return (
                        <tr key={criterion.id}>
                          <td className="py-2.5 pr-4 text-foreground">{criterion.label}</td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums text-muted-foreground">
                            {criterion.weightPercent}%
                          </td>
                          <td className="py-2.5 pl-3 text-right font-mono font-semibold tabular-nums text-foreground">
                            {score.toFixed(1)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-border pt-4 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Trade-offs & Riscos Analisados
                </p>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                  {selectedBranch.tradeoffs.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Seção 02 — Evolução nas 6 Dimensões */}
        <section id="maturidade" className="scroll-mt-24 border-t border-border py-14">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              02 · Antes vs. Implementado Agora
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Evolução Comprovada nas 6 Dimensões Críticas
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Cada barra compara a linha de base anterior (azul) com o nível entregue agora no código
              (laranja). Selecione qualquer dimensão para auditar evidências reais e pendências
              estritamente de ambiente externo.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Dimensões de maturidade SaaS"
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {MATURITY_DIMENSIONS.map((dim) => {
              const active = dim.id === selectedDimension.id;
              const basePct = Math.round((dim.baselineLevel / dim.targetLevel) * 100);
              const currPct = Math.round((dim.currentLevel / dim.targetLevel) * 100);
              return (
                <button
                  key={dim.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDimensionId(dim.id)}
                  className={`rounded-lg border p-4 text-left transition-colors ${
                    active
                      ? "border-primary bg-card"
                      : "border-border bg-card/50 hover:border-foreground/30"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      {dim.code} · {dim.shortLabel}
                    </span>
                    <span className="font-mono text-sm font-bold tabular-nums text-foreground">
                      <span className="text-xs font-normal text-muted-foreground">
                        {dim.baselineLevel.toFixed(1)} →{" "}
                      </span>
                      <span className="text-primary">{dim.currentLevel.toFixed(1)}</span>
                    </span>
                  </div>
                  <div className="relative mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-primary transition-all"
                      style={{ width: `${currPct}%` }}
                    />
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-accent/80 transition-all"
                      style={{ width: `${basePct}%` }}
                    />
                  </div>
                  <p className="mt-2.5 text-xs text-muted-foreground">{dim.currentStageName}</p>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={selectedDimension.title}
            className="mt-6 rounded-lg border border-border bg-card p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Dimensão {selectedDimension.code} · {selectedDimension.currentStageName}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-foreground">
                  {selectedDimension.title}
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {selectedDimension.summary}
                </p>
              </div>
              <div className="shrink-0 text-left sm:text-right">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  Evolução Realizada
                </p>
                <p className="mt-1 font-mono text-xl font-bold tabular-nums text-foreground">
                  {selectedDimension.baselineLevel.toFixed(1)} →{" "}
                  <span className="text-primary">{selectedDimension.currentLevel.toFixed(1)}</span>
                  <span className="text-sm font-normal text-muted-foreground"> / 5.0</span>
                </p>
                <p className="text-xs text-muted-foreground">{selectedDimension.targetStageName}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                  Implementado e Verificado no Repositório
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-foreground/90">
                  {selectedDimension.codebaseEvidence.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="mt-7 text-xs font-semibold uppercase tracking-widest text-primary">
                  Benchmark de Plataformas Unicórnio / App Store
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                  {selectedDimension.unicornBenchmark.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Layers className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Pendências de Ambiente Externo (Pré-Produção)
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-foreground/90">
                  {selectedDimension.criticalGaps.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="mt-7 text-xs font-semibold uppercase tracking-widest text-foreground">
                  Critérios Objetivos de Aceite (Comitê)
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                  {selectedDimension.acceptanceCriteria.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Seção 03 — Laboratório Interativo ao Vivo para o Super Comitê */}
        <section id="laboratorio" className="scroll-mt-24 border-t border-border py-14">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              03 · Laboratório Interativo de Validação
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Teste ao Vivo dos Novos Motores SaaS & Pedagógico
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Permite que avaliadores do comitê testem imediatamente as regras determinísticas de
              faturamento proporcional Mercado Pago, dunning de 7 dias e supressão k-anônima (N ≥ 5)
              executando diretamente os módulos de produção.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Simulador 1: Mercado Pago Proration & Dunning */}
            <article className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-center gap-2.5 border-b border-border pb-4">
                <SlidersHorizontal className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Motor Mercado Pago · src/lib/saas-billing.ts
                  </p>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    Expansão Proporcional de Licenças & Carência
                  </h3>
                </div>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div>
                  <div className="flex justify-between">
                    <label htmlFor="sim-current-seats" className="text-muted-foreground">
                      Licenças atuais
                    </label>
                    <span className="font-mono font-semibold tabular-nums">{simCurrentSeats} alunos</span>
                  </div>
                  <input
                    id="sim-current-seats"
                    type="range"
                    min={30}
                    max={500}
                    step={10}
                    value={simCurrentSeats}
                    onChange={(e) => setSimCurrentSeats(Number(e.target.value))}
                    className="mt-1.5 w-full accent-primary"
                  />
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="sim-new-seats" className="text-muted-foreground">
                      Novo volume desejado
                    </label>
                    <span className="font-mono font-semibold tabular-nums">{simNewSeats} alunos</span>
                  </div>
                  <input
                    id="sim-new-seats"
                    type="range"
                    min={30}
                    max={600}
                    step={10}
                    value={simNewSeats}
                    onChange={(e) => setSimNewSeats(Number(e.target.value))}
                    className="mt-1.5 w-full accent-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="sim-remaining-days" className="text-muted-foreground">
                        Dias restantes no ciclo
                      </label>
                      <span className="font-mono font-semibold tabular-nums">{simRemainingDays}d</span>
                    </div>
                    <input
                      id="sim-remaining-days"
                      type="range"
                      min={1}
                      max={30}
                      value={simRemainingDays}
                      onChange={(e) => setSimRemainingDays(Number(e.target.value))}
                      className="mt-1.5 w-full accent-primary"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="sim-past-due" className="text-muted-foreground">
                        Simular atraso (dunning)
                      </label>
                      <span className="font-mono font-semibold tabular-nums">{simDaysPastDue}d</span>
                    </div>
                    <input
                      id="sim-past-due"
                      type="range"
                      min={0}
                      max={10}
                      value={simDaysPastDue}
                      onChange={(e) => setSimDaysPastDue(Number(e.target.value))}
                      className="mt-1.5 w-full accent-primary"
                    />
                  </div>
                </div>

                <dl className="mt-4 divide-y divide-border rounded-md border border-border bg-muted/30 px-4 py-2 text-xs">
                  <div className="flex justify-between py-2">
                    <dt className="text-muted-foreground">Cobrança proporcional agora</dt>
                    <dd
                      data-testid="sim-prorated-charge"
                      className="font-mono font-bold tabular-nums text-foreground"
                    >
                      {prorationSim.valid
                        ? formatBrlFromCents(prorationSim.proratedChargeCents)
                        : prorationSim.reason}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-muted-foreground">Próxima recorrência mensal</dt>
                    <dd className="font-mono font-semibold tabular-nums text-primary">
                      {formatBrlFromCents(prorationSim.nextCycleTotalCents)}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-muted-foreground">Estágio dunning ({simDaysPastDue}d)</dt>
                    <dd className="font-mono font-semibold uppercase text-foreground">
                      {dunningSim.stage} · {dunningSim.accessPreserved ? "Acesso preservado" : "Suspenso"}
                    </dd>
                  </div>
                </dl>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {dunningSim.recommendedAction}
                </p>
              </div>
            </article>

            {/* Simulador 2: Motor Pedagógico Adaptativo (N >= 5) */}
            <article className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-center gap-2.5 border-b border-border pb-4">
                <GraduationCap className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Ciência da Aprendizagem · src/lib/pedagogical-adaptive.ts
                  </p>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    Recomendação Adaptativa sob K-Anonimato (N ≥ 5)
                  </h3>
                </div>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div>
                  <div className="flex justify-between">
                    <label htmlFor="sim-contributors" className="text-muted-foreground">
                      Participantes distintos na turma (limiar servidor = 5)
                    </label>
                    <span className="font-mono font-semibold tabular-nums">{simContributors}</span>
                  </div>
                  <input
                    id="sim-contributors"
                    type="range"
                    min={1}
                    max={40}
                    value={simContributors}
                    onChange={(e) => setSimContributors(Number(e.target.value))}
                    className="mt-1.5 w-full accent-primary"
                  />
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="sim-completion" className="text-muted-foreground">
                      Taxa agregada de conclusão
                    </label>
                    <span className="font-mono font-semibold tabular-nums">{simCompletionPct}%</span>
                  </div>
                  <input
                    id="sim-completion"
                    type="range"
                    min={5}
                    max={100}
                    step={5}
                    value={simCompletionPct}
                    onChange={(e) => setSimCompletionPct(Number(e.target.value))}
                    className="mt-1.5 w-full accent-primary"
                  />
                </div>

                <div
                  data-testid="sim-adaptive-output"
                  className="rounded-md border border-border bg-muted/30 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold uppercase tracking-wider text-primary">
                      {adaptiveSim.learningSciencePrinciple}
                    </span>
                    <span
                      className={`font-mono font-semibold ${
                        adaptiveSim.suppressedByPrivacy
                          ? "text-amber-600 dark:text-amber-400"
                          : "text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {adaptiveSim.suppressedByPrivacy
                        ? "SUPRIMIDO (N < 5)"
                        : `AGREGADO SEGURO (N = ${simContributors})`}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-foreground">
                    {adaptiveSim.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {adaptiveSim.rationale}
                  </p>
                  <p className="mt-3 border-t border-border pt-2.5 text-xs font-medium text-foreground">
                    Encontro sugerido: {adaptiveSim.suggestedEncounterMinutes} min · Prática:{" "}
                    <span className="text-primary">{adaptiveSim.suggestedPracticeLabel}</span>
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{adaptiveSim.evidenceNote}</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Seção 04 — Infraestrutura Crítica (Banco Lovable/Supabase & Mercado Pago) */}
        <section id="infraestrutura" className="scroll-mt-24 border-t border-border py-14">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              04 · Prontidão Técnica para Redes de Escolas
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Auditoria Pós-Implementação: Lovable/Supabase & Mercado Pago
            </h2>
          </div>

          <div className="space-y-6">
            {INFRA_DEEP_DIVES.map((infra) => {
              const Icon = infra.id === "database" ? Database : CreditCard;
              return (
                <article key={infra.id} className="rounded-lg border border-border bg-card p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                          {infra.kicker}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold text-foreground">
                          {infra.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">{infra.subtitle}</p>
                      </div>
                    </div>
                    <div className="shrink-0 font-mono text-sm font-semibold tabular-nums text-foreground">
                      {infra.baselineMaturity.toFixed(1)} →{" "}
                      <span className="text-primary">{infra.currentMaturity.toFixed(1)}</span>
                      <span className="text-muted-foreground"> / {infra.targetMaturity.toFixed(1)}</span>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-8 md:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                        Implementado e Verificado no Código
                      </h4>
                      <dl className="mt-3 divide-y divide-border text-sm">
                        {infra.verifiedStrengths.map((item) => (
                          <div key={item.area} className="py-3 first:pt-0">
                            <dt className="font-semibold text-foreground">{item.area}</dt>
                            <dd className="mt-1 leading-relaxed text-muted-foreground">
                              {item.detail}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                        Ações de Ambiente Externo (Pré-Produção)
                      </h4>
                      <dl className="mt-3 divide-y divide-border text-sm">
                        {infra.requiredUpgrades.map((item) => (
                          <div key={item.area} className="py-3 first:pt-0">
                            <dt className="font-semibold text-foreground">{item.area}</dt>
                            <dd className="mt-1 leading-relaxed text-muted-foreground">
                              {item.detail}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Seção 05 — Etapas Executadas com Ciência da Aprendizagem */}
        <section id="cronograma" className="scroll-mt-24 border-t border-border py-14">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                05 · Ciência da Aprendizagem Aplicada à Execução
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
                Registro das 4 Etapas Entregues ({totalWeeks} Semanas)
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar etapas do cronograma">
              <button
                type="button"
                onClick={() => setSelectedStageFilter("all")}
                aria-pressed={selectedStageFilter === "all"}
                className={`min-h-[40px] rounded-md border px-3 text-xs font-semibold transition-colors ${
                  selectedStageFilter === "all"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                Todas ({ROADMAP_STAGES.length})
              </button>
              {ROADMAP_STAGES.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStageFilter(stage.id)}
                  aria-pressed={selectedStageFilter === stage.id}
                  className={`min-h-[40px] rounded-md border px-3 text-xs font-semibold transition-colors ${
                    selectedStageFilter === stage.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {stage.phaseCode}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {visibleStages.map((stage) => (
              <article key={stage.id} className="rounded-lg border border-border bg-card p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-2 border-b border-border pb-4 sm:flex-row sm:items-baseline">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                      {stage.phaseCode} · {stage.weeksLabel}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-foreground">
                      {stage.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    {stage.status === "implementado_no_codigo"
                      ? "Implementado no código"
                      : "Pronto p/ banca do comitê"}
                  </span>
                </div>

                <div className="mt-4 rounded-md border border-border bg-muted/40 p-4">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground">
                    <GraduationCap className="h-4 w-4 text-primary" />
                    <span>Ciência da Aprendizagem · {stage.learningSciencePrinciple}</span>
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {stage.learningScienceRationale}
                  </p>
                </div>

                <div className="mt-5 grid gap-6 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Entregáveis Implementados
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-foreground/90">
                      {stage.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-border pt-4 md:col-span-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                      Status do Gate de Verificação
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                      {stage.verificationGate}
                    </p>
                    <p className="mt-4 text-xs text-muted-foreground">
                      Banca envolvida: {stage.committeeDisciplines.join(" · ")}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Seção 06 — Comitê Avaliador Multidisciplinar (7 Especialidades) */}
        <section id="comite" className="scroll-mt-24 border-t border-border py-14">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              06 · Banca de Avaliação Pós-Doutoral
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Rubrica do Comitê Multidisciplinar (7 Especialidades)
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {COMMITTEE_DISCIPLINES.map((discipline, index) => (
              <article key={discipline.id} className="rounded-lg border border-border bg-card p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground tabular-nums">
                  0{index + 1} · Especialidade
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                  {discipline.area}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {discipline.focus}
                </p>
                <ul className="mt-3.5 space-y-1.5 border-t border-border pt-3 text-xs leading-relaxed text-foreground/90">
                  {discipline.auditQuestions.map((q) => (
                    <li key={q}>• {q}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Seção 07 — Super Prompt Pós-Implementação para Comitê e Outras IAs */}
        <section id="super-prompt" className="scroll-mt-24 border-t border-border py-14">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                07 · Artefato para Submissão ao Comitê e Outras IAs
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
                Super Prompt de Avaliação Pós-Implementação (ToT)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Copie o dossiê abaixo ou baixe o PDF atualizado para submeter a implementação à
                avaliação independente do Super Comitê de Pós-Doutores e outras inteligências
                artificiais.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyPrompt}
                data-testid="copy-super-prompt-btn"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted whitespace-nowrap"
              >
                {copiedPrompt ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span>Super Prompt copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-primary" />
                    <span>Copiar Super Prompt</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={pdfState === "generating"}
                data-testid="bottom-download-pdf-btn"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60 whitespace-nowrap"
              >
                <Download className="h-4 w-4" />
                <span>Baixar Dossiê em PDF</span>
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-5 py-3 text-xs text-muted-foreground">
              <span className="font-mono uppercase tracking-wider">
                dossie-avaliacao-comite-tot.txt
              </span>
              <span className="tabular-nums">
                {SAAS_AUDIT_SUPER_PROMPT.length.toLocaleString("pt-BR")} caracteres
              </span>
            </div>
            <pre className="max-h-[540px] overflow-auto whitespace-pre-wrap p-5 font-mono text-xs leading-relaxed text-foreground sm:p-6 sm:text-[13px]">
              {SAAS_AUDIT_SUPER_PROMPT}
            </pre>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 safe-bottom">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6">
          <p>
            {AUDIT_METADATA.organizationName} · {AUDIT_METADATA.productName} · Dossiê Pós-Implementação SaaS
          </p>
          <div className="flex items-center gap-4">
            <Link to="/" className="hover:text-foreground">
              Início
            </Link>
            <Link to="/escolas" className="hover:text-foreground">
              Escolas
            </Link>
            <Link to="/auth" className="hover:text-foreground">
              Entrar
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
