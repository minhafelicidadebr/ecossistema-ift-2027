import { FormEvent, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Layers,
  Loader2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  SAAS_APP_CATALOG,
  calculateModularSaasPricing,
  formatBrl,
  type BillingCycle,
  type SaasAppId,
  type SaasSegment,
} from "@/lib/saas-plans";
import { getVerifiedFirebaseUid, saveCloudSaasQuote } from "@/lib/firebase/cloudRepository";

const SEGMENT_OPTIONS: ReadonlyArray<{ id: SaasSegment; label: string }> = [
  { id: "individual", label: "Individual" },
  { id: "escola", label: "Escola / Rede" },
  { id: "empresa", label: "Empresa / RH" },
  { id: "consultoria", label: "Consultoria" },
];

const APP_ICONS: Record<SaasAppId, typeof Sparkles> = {
  app_bem_estar: Sparkles,
  app_curso_7_eixos: GraduationCap,
  app_nr1_corporativo: Building2,
};

const APP_ACCENTS: Record<
  SaasAppId,
  { borderSelected: string; badgeText: string; checkBg: string; ring: string }
> = {
  app_bem_estar: {
    borderSelected: "border-[#0F766E] dark:border-[#2DD4BF] bg-[#F0FDF9] dark:bg-[#0E2925]/60",
    badgeText: "text-[#0F766E] dark:text-[#2DD4BF]",
    checkBg: "bg-[#0F766E] text-white",
    ring: "ring-[#0F766E]/20",
  },
  app_curso_7_eixos: {
    borderSelected: "border-[#0891B2] dark:border-[#22D3EE] bg-[#F0F9FF] dark:bg-[#0D2532]/60",
    badgeText: "text-[#0891B2] dark:text-[#22D3EE]",
    checkBg: "bg-[#0891B2] text-white",
    ring: "ring-[#0891B2]/20",
  },
  app_nr1_corporativo: {
    borderSelected: "border-[#B45309] dark:border-[#FACC15] bg-[#FFFBEB] dark:bg-[#29210C]/55",
    badgeText: "text-[#B45309] dark:text-[#FACC15]",
    checkBg: "bg-[#B45309] text-white",
    ring: "ring-[#B45309]/20",
  },
};

export default function ModularSaasConfigurator() {
  const [segment, setSegment] = useState<SaasSegment>("empresa");
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("anual");
  const [selectedApps, setSelectedApps] = useState<SaasAppId[]>(["app_nr1_corporativo"]);

  // Quote submission state
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [quoteSuccess, setQuoteSuccess] = useState<{
    quoteId: string;
    totalBrl: string;
    planLabel: string;
  } | null>(null);

  const pricing = useMemo(
    () =>
      calculateModularSaasPricing({
        selectedIds: selectedApps,
        segment,
        billingCycle,
      }),
    [selectedApps, segment, billingCycle],
  );

  const toggleApp = (appId: SaasAppId) => {
    setQuoteSuccess(null);
    setQuoteError(null);
    setSelectedApps((prev) => {
      if (prev.includes(appId)) {
        if (prev.length === 1) return prev;
        return prev.filter((id) => id !== appId);
      }
      return [...prev, appId];
    });
  };

  const applyPreset = (preset: "single-nr1" | "edu-duo" | "suite-360") => {
    setQuoteSuccess(null);
    setQuoteError(null);
    if (preset === "single-nr1") {
      setSelectedApps(["app_nr1_corporativo"]);
      setSegment("empresa");
    } else if (preset === "edu-duo") {
      setSelectedApps(["app_bem_estar", "app_curso_7_eixos"]);
      setSegment("escola");
    } else {
      setSelectedApps(["app_bem_estar", "app_curso_7_eixos", "app_nr1_corporativo"]);
    }
  };

  const handleQuoteSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setQuoteError(null);
    if (!contactName.trim() || !contactEmail.trim().includes("@")) {
      setQuoteError("Informe seu nome e um e-mail corporativo ou pessoal válido.");
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch("/api/saas/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactName: contactName.trim(),
          email: contactEmail.trim(),
          organization: organization.trim() || undefined,
          segment,
          billingCycle,
          selectedApps,
        }),
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || "Não foi possível registrar a proposta agora.");
      }
      const cloudUid = getVerifiedFirebaseUid();
      if (cloudUid) {
        void saveCloudSaasQuote(cloudUid, {
          quoteId: data.quoteId,
          contactName: contactName.trim(),
          email: contactEmail.trim(),
          organization: organization.trim() || undefined,
          segment,
          billingCycle,
          selectedApps,
          monthlyTotalBrl: data.pricing.monthlyAfterDiscounts,
        }).catch(() => {});
      }
      setQuoteSuccess({
        quoteId: data.quoteId,
        totalBrl: formatBrl(data.pricing.monthlyAfterDiscounts),
        planLabel: data.pricing.bundleName,
      });
      setShowQuoteForm(false);
    } catch (err) {
      setQuoteError(
        err instanceof Error ? err.message : "Erro temporário ao registrar sua solicitação.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const singleAppObj =
    selectedApps.length === 1
      ? SAAS_APP_CATALOG.find((a) => a.id === selectedApps[0]) ?? null
      : null;

  const annualDiscountAmount =
    pricing.annualDiscountRate > 0
      ? Math.max(0, pricing.baseMonthlyTotal - pricing.bundleDiscountAmount - pricing.monthlyAfterDiscounts)
      : 0;

  return (
    <div className="space-y-8" data-testid="modular-saas-configurator">
      {/* Header + Quick Presets */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF]">
            Planos Flexíveis · 1, 2 ou 3 Aplicativos
          </p>
          <h2
            id="planos-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.12] [text-wrap:balance]"
          >
            Contrate 1 aplicativo com autonomia ou combine em Suite 360º.
          </h2>
          <p className="text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
            Cada aplicativo funciona de forma independente com gestão e plano próprios. Ao combinar
            2 aplicativos, você ganha{" "}
            <strong className="text-[#162033] dark:text-white">15% de desconto</strong>; na Suite
            completa com os 3 aplicativos, economize{" "}
            <strong className="text-[#162033] dark:text-white">25%</strong> — acumulável com{" "}
            <strong className="text-[#162033] dark:text-white">18% no plano anual</strong>.
          </p>
        </div>

        {/* Fast Scenario Presets */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => applyPreset("single-nr1")}
            className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold border transition-colors ${
              selectedApps.length === 1 && selectedApps[0] === "app_nr1_corporativo"
                ? "bg-[#0B1E26] text-white border-[#0B1E26] dark:bg-[#EAB308] dark:text-[#0B1920] dark:border-[#EAB308]"
                : "bg-white dark:bg-[#161C29] text-[#334155] dark:text-slate-200 border-[#D9D0C1] dark:border-slate-700 hover:border-[#0F766E]"
            }`}
          >
            Só NR-1 Corporativo
          </button>
          <button
            type="button"
            onClick={() => applyPreset("edu-duo")}
            className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold border transition-colors ${
              selectedApps.length === 2 &&
              selectedApps.includes("app_bem_estar") &&
              selectedApps.includes("app_curso_7_eixos")
                ? "bg-[#0F766E] text-white border-[#0F766E]"
                : "bg-white dark:bg-[#161C29] text-[#334155] dark:text-slate-200 border-[#D9D0C1] dark:border-slate-700 hover:border-[#0F766E]"
            }`}
          >
            Combo Educacional (2 apps -15%)
          </button>
          <button
            type="button"
            onClick={() => applyPreset("suite-360")}
            className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold border transition-colors ${
              selectedApps.length === 3
                ? "bg-[#D96B16] text-white border-[#D96B16]"
                : "bg-white dark:bg-[#161C29] text-[#334155] dark:text-slate-200 border-[#D9D0C1] dark:border-slate-700 hover:border-[#D96B16]"
            }`}
          >
            Suite 360º (3 apps -25%)
          </button>
        </div>
      </div>

      {/* Controls Bar: Segment Profile + Billing Cadence */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-4 shadow-xs">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Perfil de contratação"
        >
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-slate-400 mr-2">
            Perfil:
          </span>
          {SEGMENT_OPTIONS.map((prof) => {
            const active = segment === prof.id;
            return (
              <button
                key={prof.id}
                type="button"
                onClick={() => {
                  setSegment(prof.id);
                  setQuoteSuccess(null);
                }}
                aria-pressed={active}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#0F766E] text-white shadow-xs"
                    : "bg-[#FAF7F2] dark:bg-[#111622] text-[#334155] dark:text-slate-300 hover:bg-[#EFE7DA] dark:hover:bg-slate-800"
                }`}
              >
                {prof.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0" role="group" aria-label="Ciclo de cobrança">
          <button
            type="button"
            onClick={() => setBillingCycle("mensal")}
            aria-pressed={billingCycle === "mensal"}
            className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold transition-colors ${
              billingCycle === "mensal"
                ? "bg-[#162033] dark:bg-white text-white dark:text-[#162033]"
                : "bg-[#FAF7F2] dark:bg-[#111622] text-[#4A5568] dark:text-slate-300"
            }`}
          >
            Mensal
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle("anual")}
            aria-pressed={billingCycle === "anual"}
            className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
              billingCycle === "anual"
                ? "bg-[#162033] dark:bg-white text-white dark:text-[#162033]"
                : "bg-[#FAF7F2] dark:bg-[#111622] text-[#4A5568] dark:text-slate-300"
            }`}
          >
            Anual
            <span className="font-mono text-[10px] font-bold text-[#10B981] dark:text-[#059669]">
              -18%
            </span>
          </button>
        </div>
      </div>

      {/* Main 12-Column Configurator Grid: 7 cols App Selector + 5 cols Live Pricing Summary */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: 3 Autonomous Toggleable App Cards */}
        <div className="lg:col-span-7 space-y-4">
          {SAAS_APP_CATALOG.map((app) => {
            const isSelected = selectedApps.includes(app.id);
            const Icon = APP_ICONS[app.id];
            const accent = APP_ACCENTS[app.id];
            const basePrice = app.monthlyPricesBySegment[segment];
            const limitLabel = app.limitsBySegment[segment];

            return (
              <div
                key={app.id}
                className={`rounded-2xl border-2 p-5 sm:p-6 transition-all ${
                  isSelected
                    ? `${accent.borderSelected} ring-4 ${accent.ring}`
                    : "border-[#E4DDD0] dark:border-[#2A3347] bg-white dark:bg-[#161C29] hover:border-slate-300 dark:hover:border-slate-600"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => toggleApp(app.id)}
                      aria-pressed={isSelected}
                      aria-label={`${isSelected ? "Remover" : "Selecionar"} ${app.name}`}
                      data-testid={`saas-toggle-${app.id}`}
                      className={`mt-0.5 w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? `${accent.checkBg} border-transparent`
                          : "border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111622]"
                      }`}
                    >
                      {isSelected && <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />}
                    </button>

                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`font-mono text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 ${accent.badgeText}`}
                        >
                          <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                          {app.code} · {app.category}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleApp(app.id)}
                        className="text-left font-editorial text-xl font-semibold text-[#162033] dark:text-white leading-snug hover:underline"
                      >
                        {app.name}
                      </button>
                      <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {app.tagline}
                      </p>
                      <p className="font-mono text-[11px] text-[#0F766E] dark:text-[#2DD4BF]">
                        {limitLabel}
                      </p>
                    </div>
                  </div>

                  {/* Standalone Price Column */}
                  <div className="sm:text-right shrink-0 pl-9 sm:pl-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                      Avulso ({SEGMENT_OPTIONS.find((p) => p.id === segment)?.label})
                    </p>
                    <p className="font-editorial text-2xl font-bold tabular-nums text-[#162033] dark:text-white">
                      {formatBrl(basePrice)}
                      <span className="text-xs font-ui font-normal text-[#64748B] dark:text-slate-400">
                        /mês
                      </span>
                    </p>
                  </div>
                </div>

                {/* Highlights + Direct Standalone Action */}
                <div className="mt-4 pt-4 border-t border-[#E4DDD0]/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pl-0 sm:pl-9">
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#334155] dark:text-slate-300">
                    {app.deliverables.slice(0, 2).map((item) => (
                      <span key={item} className="inline-flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                  <Link
                    to={app.routePlans}
                    className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1 shrink-0"
                  >
                    Ver plano autônomo <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Live Tabular-Nums Investment Summary & Quote Action */}
        <aside className="lg:col-span-5 lg:sticky lg:top-20 rounded-2xl bg-white dark:bg-[#161C29] border-2 border-[#162033]/15 dark:border-[#2A3347] p-6 sm:p-7 shadow-[0_18px_40px_rgba(22,32,51,0.08)] space-y-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F766E] dark:text-[#2DD4BF]">
                {pricing.bundleName}
              </p>
              <h3 className="font-editorial text-2xl font-semibold text-[#162033] dark:text-white mt-0.5">
                {pricing.isAutonomousSingle
                  ? "1 Aplicativo Autônomo"
                  : `${pricing.appCount} Aplicativos Combinados`}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#0F766E]/10 text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>

          {/* Line items */}
          <div className="space-y-2.5 text-sm border-y border-[#E4DDD0] dark:border-slate-800 py-4">
            {pricing.selectedApps.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-2">
                <span className="text-[#334155] dark:text-slate-200 truncate">{item.shortName}</span>
                <span className="font-mono text-xs font-semibold tabular-nums text-[#162033] dark:text-white shrink-0">
                  {formatBrl(item.monthlyPricesBySegment[segment])}/mês
                </span>
              </div>
            ))}

            {pricing.bundleDiscountRate > 0 && (
              <div className="flex items-center justify-between gap-2 text-emerald-700 dark:text-emerald-400 pt-1">
                <span className="text-xs font-semibold">
                  Desconto progressivo ({Math.round(pricing.bundleDiscountRate * 100)}%)
                </span>
                <span className="font-mono text-xs font-bold tabular-nums">
                  -{formatBrl(pricing.bundleDiscountAmount)}/mês
                </span>
              </div>
            )}

            {annualDiscountAmount > 0 && (
              <div className="flex items-center justify-between gap-2 text-emerald-700 dark:text-emerald-400">
                <span className="text-xs font-semibold">
                  Benefício anual ({Math.round(pricing.annualDiscountRate * 100)}%)
                </span>
                <span className="font-mono text-xs font-bold tabular-nums">
                  -{formatBrl(annualDiscountAmount)}/mês
                </span>
              </div>
            )}
          </div>

          {/* Final Price */}
          <div className="space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                Investimento mensal equivalente
              </span>
              {pricing.monthlySavingsTotal > 0 && (
                <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  Economia: {formatBrl(pricing.monthlySavingsTotal * 12)}/ano
                </span>
              )}
            </div>
            <div className="flex items-baseline gap-2">
              <span
                className="font-editorial text-4xl font-bold tabular-nums text-[#162033] dark:text-white"
                data-testid="saas-monthly-total"
              >
                {formatBrl(pricing.monthlyAfterDiscounts)}
              </span>
              <span className="text-sm text-[#64748B] dark:text-slate-400">/mês</span>
            </div>
            <p className="font-mono text-xs tabular-nums text-[#4A5568] dark:text-slate-400">
              {billingCycle === "anual"
                ? `Cobrança anual: ${formatBrl(pricing.annualTotal)} (12 meses)`
                : "Sem fidelidade · cancele quando quiser"}
            </p>
          </div>

          {/* Included Applications */}
          <div className="rounded-xl bg-[#FAF7F2] dark:bg-[#111622] border border-[#E4DDD0] dark:border-slate-800 p-3.5 space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
              Aplicativos inclusos na contratação:
            </p>
            <ul className="space-y-1.5 text-xs text-[#334155] dark:text-slate-200">
              {pricing.selectedApps.map((app) => (
                <li key={app.id} className="flex items-center justify-between gap-2">
                  <span className="truncate font-medium">{app.shortName}</span>
                  <span className="font-mono text-[10px] text-[#0F766E] dark:text-[#2DD4BF] shrink-0">
                    {app.category}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quote Confirmation OR Inline Form OR CTA Buttons */}
          {quoteSuccess ? (
            <div
              className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 p-4 space-y-2.5"
              data-testid="saas-quote-confirmation"
            >
              <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Proposta {quoteSuccess.quoteId} registrada
              </div>
              <p className="text-xs text-emerald-900/90 dark:text-emerald-200/90 leading-relaxed">
                Configuração <strong>{quoteSuccess.planLabel}</strong> ({quoteSuccess.totalBrl}/mês)
                salva com segurança. Você já pode acessar o ambiente agora:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  to={singleAppObj ? singleAppObj.routeDemo : "/playbook-nr1/demo"}
                  className="min-h-[38px] px-3.5 rounded-lg bg-[#0F766E] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  Acessar ambiente agora <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : showQuoteForm ? (
            <form onSubmit={handleQuoteSubmit} className="space-y-3 pt-1">
              <input
                type="text"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Seu nome completo"
                className="w-full min-h-[44px] rounded-xl bg-[#FAF7F2] dark:bg-[#111622] border border-[#D9D0C1] dark:border-slate-700 px-3.5 text-sm text-[#162033] dark:text-white"
              />
              <input
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="Seu e-mail (ex.: nome@empresa.com.br)"
                className="w-full min-h-[44px] rounded-xl bg-[#FAF7F2] dark:bg-[#111622] border border-[#D9D0C1] dark:border-slate-700 px-3.5 text-sm text-[#162033] dark:text-white"
              />
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Empresa, escola ou consultoria (opcional)"
                className="w-full min-h-[44px] rounded-xl bg-[#FAF7F2] dark:bg-[#111622] border border-[#D9D0C1] dark:border-slate-700 px-3.5 text-sm text-[#162033] dark:text-white"
              />
              {quoteError && (
                <p role="alert" className="text-xs text-rose-700 dark:text-rose-400 font-medium">
                  {quoteError}
                </p>
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowQuoteForm(false)}
                  className="min-h-[44px] px-3.5 rounded-xl border border-[#D9D0C1] dark:border-slate-700 text-xs font-semibold text-[#334155] dark:text-slate-200"
                >
                  Voltar
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 min-h-[44px] rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      Confirmar configuração <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setShowQuoteForm(true)}
                data-testid="saas-open-quote-btn"
                className="w-full min-h-[48px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                {pricing.isAutonomousSingle
                  ? `Contratar ${singleAppObj?.shortName ?? "este app"}`
                  : `Solicitar ${pricing.bundleName}`}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {singleAppObj && (
                <Link
                  to={singleAppObj.routePlans}
                  className="w-full min-h-[44px] px-4 rounded-xl border border-[#D9D0C1] dark:border-slate-700 text-[#162033] dark:text-slate-100 hover:bg-[#F4EFE6] dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  Ir direto para página de planos de {singleAppObj.shortName}
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
