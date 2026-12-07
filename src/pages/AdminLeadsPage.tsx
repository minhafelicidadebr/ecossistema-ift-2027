import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Download,
  FileText,
  HeartHandshake,
  KeyRound,
  Loader2,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";
import InstituteLogo from "@/components/InstituteLogo";
import DarkModeToggle from "@/components/DarkModeToggle";
import { ZONE_LABELS, type PermaZone } from "@/lib/perma-assessment";
import {
  ECOSYSTEM_LEAD_CATEGORY_LABELS,
  ECOSYSTEM_LEAD_STAGE_LABELS,
  PARTNER_SUPPORT_TYPE_LABELS,
  type EcosystemLeadCategory,
  type EcosystemLeadRecord,
  type EcosystemLeadStage,
} from "@/lib/leads/ecosystemLeadsEngine";
import { downloadAiBlueprintTxt } from "@/lib/provinha-da-alegria/aiBlueprintExporter";

interface AdminLeadRow {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  email: string;
  audience: string;
  status: "iniciado" | "concluido";
  overallScore: number | null;
  overallZone: PermaZone | null;
  scores: {
    P: number | null;
    E: number | null;
    R: number | null;
    M: number | null;
    A: number | null;
    V: number | null;
  };
  topFocusPillar: string | null;
  recommendedModule: string | null;
  recommendedAxis: string | null;
  source: string;
}

interface AdminAuthStatus {
  configuredViaEnv: boolean;
  needsSetup: boolean;
}

interface AdminFamilyEngagementRow {
  id: string;
  createdAt: string;
  familyUid: string;
  familyName: string;
  email: string;
  relationshipRole: string;
  authProvider: "google" | "quick_email";
  eventType: string;
  giftKind: string;
  tedId: string;
  fromStudentName: string;
  schoolOrCity: string;
  consentVersion: string;
}

type AdminViewTab = "ecossistema" | "perma" | "familias";

export default function AdminLeadsPage() {
  // Bearer token stays strictly in React memory (never persisted in localStorage/sessionStorage).
  const [token, setToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<AdminAuthStatus | null>(null);
  const [passcode, setPasscode] = useState("");
  const [confirmPasscode, setConfirmPasscode] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminViewTab>("ecossistema");

  // PERMA+V leads state
  const [leads, setLeads] = useState<AdminLeadRow[]>([]);
  // Unified Ecosystem leads state (Parceiros da Educação, Escolas Piloto 2027, Institucional)
  const [ecosystemLeads, setEcosystemLeads] = useState<EcosystemLeadRecord[]>([]);
  // Ponte Família-Escola engagement telemetry
  const [familyEngagements, setFamilyEngagements] = useState<AdminFamilyEngagementRow[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [exportingCsv, setExportingCsv] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"todos" | "concluido" | "iniciado">("todos");
  const [ecoCategoryFilter, setEcoCategoryFilter] = useState<EcosystemLeadCategory | "todos">("todos");
  const [ecoStageFilter, setEcoStageFilter] = useState<EcosystemLeadStage | "todos">("todos");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingStageId, setUpdatingStageId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/leads/status")
      .then((r) => r.json())
      .then((data: AdminAuthStatus) => {
        if (active) setAuthStatus(data);
      })
      .catch(() => {
        if (active) setAuthStatus({ configuredViaEnv: false, needsSetup: false });
      });
    return () => {
      active = false;
    };
  }, []);

  const fetchAllLeads = useCallback(async (activeToken: string) => {
    setLoadingLeads(true);
    try {
      const [permaRes, ecoRes, famRes] = await Promise.all([
        fetch("/api/admin/leads", {
          headers: { Authorization: `Bearer ${activeToken}` },
        }),
        fetch("/api/admin/ecosystem-leads", {
          headers: { Authorization: `Bearer ${activeToken}` },
        }),
        fetch("/api/admin/family-engagements", {
          headers: { Authorization: `Bearer ${activeToken}` },
        }),
      ]);

      if (permaRes.status === 401 || ecoRes.status === 401 || famRes.status === 401) {
        setToken(null);
        setAuthError("Sessão expirada. Entre novamente com a senha administrativa.");
        return;
      }

      const permaData = (await permaRes.json()) as { leads?: AdminLeadRow[] };
      const ecoData = (await ecoRes.json()) as { leads?: EcosystemLeadRecord[] };
      const famData = (await famRes.json()) as { engagements?: AdminFamilyEngagementRow[] };
      setLeads(permaData.leads ?? []);
      setEcosystemLeads(ecoData.leads ?? []);
      setFamilyEngagements(famData.engagements ?? []);
    } finally {
      setLoadingLeads(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      void fetchAllLeads(token);
    }
  }, [token, fetchAllLeads]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (authStatus?.needsSetup && passcode !== confirmPasscode) {
      setAuthError("As senhas informadas não coincidem.");
      return;
    }
    setAuthLoading(true);
    try {
      const endpoint = authStatus?.needsSetup
        ? "/api/admin/leads/setup"
        : "/api/admin/leads/auth";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || "Não foi possível validar o acesso.");
        return;
      }
      setPasscode("");
      setConfirmPasscode("");
      setAuthStatus((prev) => (prev ? { ...prev, needsSetup: false } : prev));
      setToken(data.token);
    } catch {
      setAuthError("Erro de conexão ao verificar acesso administrativo.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleExportCsv = async () => {
    if (!token) return;
    setExportingCsv(true);
    try {
      const endpoint =
        activeTab === "ecossistema"
          ? "/api/admin/ecosystem-leads/export.csv"
          : activeTab === "familias"
            ? "/api/admin/family-engagements/export.csv"
            : "/api/admin/leads/export.csv";
      const filename =
        activeTab === "ecossistema"
          ? `leads-ecossistema-parceiros-${new Date().toISOString().slice(0, 10)}.csv`
          : activeTab === "familias"
            ? `participacao-familias-${new Date().toISOString().slice(0, 10)}.csv`
            : `leads-teste-felicidade-perma-v-${new Date().toISOString().slice(0, 10)}.csv`;

      const res = await fetch(endpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setExportingCsv(false);
    }
  };

  const handleDeletePermaLead = async (id: string) => {
    if (!token) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/leads/${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setLeads((prev) => prev.filter((item) => item.id !== id));
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeleteEcoLead = async (id: string) => {
    if (!token) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/ecosystem-leads/${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setEcosystemLeads((prev) => prev.filter((item) => item.id !== id));
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeleteFamilyEngagement = async (id: string) => {
    if (!token) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/family-engagements/${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setFamilyEngagements((prev) => prev.filter((item) => item.id !== id));
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleUpdateEcoStage = async (id: string, stage: EcosystemLeadStage) => {
    if (!token) return;
    setUpdatingStageId(id);
    try {
      const res = await fetch(`/api/admin/ecosystem-leads/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ stage }),
      });
      if (res.ok) {
        const data = (await res.json()) as { lead?: EcosystemLeadRecord };
        if (data.lead) {
          setEcosystemLeads((prev) =>
            prev.map((item) => (item.id === id ? data.lead! : item)),
          );
        }
      }
    } finally {
      setUpdatingStageId(null);
    }
  };

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== "todos" && lead.status !== statusFilter) return false;
      if (!q) return true;
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        (lead.topFocusPillar || "").toLowerCase().includes(q) ||
        lead.audience.toLowerCase().includes(q)
      );
    });
  }, [leads, searchQuery, statusFilter]);

  const filteredEcoLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ecosystemLeads.filter((lead) => {
      if (ecoCategoryFilter !== "todos" && lead.category !== ecoCategoryFilter) return false;
      if (ecoStageFilter !== "todos" && lead.stage !== ecoStageFilter) return false;
      if (!q) return true;
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.organization.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.whatsapp.toLowerCase().includes(q) ||
        lead.message.toLowerCase().includes(q)
      );
    });
  }, [ecosystemLeads, ecoCategoryFilter, ecoStageFilter, searchQuery]);

  const kpis = useMemo(() => {
    const total = leads.length;
    const completed = leads.filter((l) => l.status === "concluido");
    const avgScore =
      completed.length > 0
        ? Math.round(
            completed.reduce((acc, l) => acc + (l.overallScore ?? 0), 0) / completed.length,
          )
        : null;
    const completionRate = total > 0 ? Math.round((completed.length / total) * 100) : 0;

    const focusCount = new Map<string, number>();
    for (const l of completed) {
      if (l.topFocusPillar) {
        focusCount.set(l.topFocusPillar, (focusCount.get(l.topFocusPillar) ?? 0) + 1);
      }
    }
    const topFocus =
      [...focusCount.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";

    const partnerCount = ecosystemLeads.filter((l) => l.category === "parceiro_educacao").length;
    const pilotSchoolsCount = ecosystemLeads.filter((l) => l.category === "escola_piloto").length;
    const activePartnersCount = ecosystemLeads.filter((l) => l.stage === "parceiro_ativo").length;

    const uniqueFamilies = new Set(familyEngagements.map((e) => e.familyUid)).size;
    const lgpdConsentsCount = familyEngagements.filter(
      (e) => e.eventType === "lgpd_consent_accepted",
    ).length;
    const tedsWatchedCount = familyEngagements.filter((e) => e.eventType === "ted_watched").length;
    const googleFamilyCount = familyEngagements.filter((e) => e.authProvider === "google").length;

    return {
      total,
      completedCount: completed.length,
      avgScore,
      completionRate,
      topFocus,
      ecoTotal: ecosystemLeads.length,
      partnerCount,
      pilotSchoolsCount,
      activePartnersCount,
      familyTotal: familyEngagements.length,
      uniqueFamilies,
      lgpdConsentsCount,
      tedsWatchedCount,
      googleFamilyCount,
    };
  }, [leads, ecosystemLeads, familyEngagements]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F141D] text-slate-900 dark:text-slate-100 font-ui flex flex-col">
      {/* Clean SaaS Admin Header */}
      <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-[#111622]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link to="/" className="shrink-0" aria-label="Voltar ao portal inicial">
              <InstituteLogo size="sm" />
            </Link>
            <span className="h-5 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-300 truncate hidden sm:inline">
              Central Unificada de Leads · Ecossistema IFT
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="admin-export-blueprint-btn"
              onClick={() => downloadAiBlueprintTxt()}
              className="min-h-[38px] px-3 rounded-lg border border-[#0B6E75]/30 bg-[#EFFCFC] dark:bg-teal-950/30 text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF] hover:bg-[#DCF7F7] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Exportar Blueprint IA (.txt)</span>
              <span className="md:hidden">Blueprint .txt</span>
            </button>
            <Link
              to="/"
              className="min-h-[38px] px-3 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Voltar ao portal</span>
            </Link>
            <DarkModeToggle />
            {token && (
              <button
                type="button"
                onClick={() => setToken(null)}
                className="min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sair</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {!token ? (
          /* Protected Admin Unlock / First-Run Setup Form */
          <div className="max-w-md mx-auto mt-6 sm:mt-12 rounded-2xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="w-11 h-11 rounded-xl bg-[#0F766E]/10 text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center">
                <KeyRound className="w-5 h-5" aria-hidden="true" />
              </div>
              <h1 className="font-editorial text-2xl font-semibold text-slate-900 dark:text-white">
                {authStatus?.needsSetup
                  ? "Definir senha da Central de Leads"
                  : "Acesso à Central Unificada de Leads"}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {authStatus?.needsSetup
                  ? "Primeiro acesso: crie uma senha administrativa (mínimo 8 caracteres) para proteger a tabela de Parceiros da Educação, Escolas Piloto 2027 e Pesquisa PERMA+V."
                  : "Informe a senha administrativa para gerenciar Parceiros da Educação, Escolas Piloto 2027, participantes PERMA+V e baixar planilhas CSV."}
              </p>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-passcode"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  {authStatus?.needsSetup ? "Nova senha administrativa" : "Senha administrativa"}
                </label>
                <input
                  id="admin-passcode"
                  type="password"
                  required
                  minLength={authStatus?.needsSetup ? 8 : 1}
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="••••••••"
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#111622] border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                />
              </div>

              {authStatus?.needsSetup && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="admin-passcode-confirm"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Confirmar senha
                  </label>
                  <input
                    id="admin-passcode-confirm"
                    type="password"
                    required
                    minLength={8}
                    value={confirmPasscode}
                    onChange={(e) => setConfirmPasscode(e.target.value)}
                    placeholder="Repita a senha"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#111622] border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                  />
                </div>
              )}

              {authError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 rounded-xl px-3.5 py-2.5"
                >
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full min-h-[46px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
              >
                {authLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {authStatus?.needsSetup ? "Salvar senha e acessar planilha" : "Desbloquear painel"}
                </span>
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Unified CRM View */
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                  CRM do Ecossistema · Parceiros da Educação, Escolas Piloto 2027 &amp; PERMA+V
                </p>
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
                  Tabela Unificada de Captação e Parcerias
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => void fetchAllLeads(token)}
                  disabled={loadingLeads}
                  className="min-h-[42px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#161C29] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${loadingLeads ? "animate-spin" : ""}`}
                    aria-hidden="true"
                  />
                  <span>Atualizar</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={
                    exportingCsv ||
                    (activeTab === "ecossistema"
                      ? ecosystemLeads.length === 0
                      : activeTab === "familias"
                        ? familyEngagements.length === 0
                        : leads.length === 0)
                  }
                  className="min-h-[42px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap disabled:opacity-50 cursor-pointer"
                >
                  {exportingCsv ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Download className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>Baixar Planilha (.CSV / Excel)</span>
                </button>
              </div>
            </div>

            {/* Abas Principais do CRM */}
            <div
              role="tablist"
              aria-label="Tipo de base de leads"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800"
            >
              <button
                type="button"
                role="tab"
                data-testid="admin-tab-ecossistema"
                aria-selected={activeTab === "ecossistema"}
                onClick={() => setActiveTab("ecossistema")}
                className={`min-h-[38px] px-4 rounded-lg text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  activeTab === "ecossistema"
                    ? "bg-[#0B6E75] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                <span>Parceiros da Educação &amp; Escolas ({kpis.ecoTotal})</span>
              </button>
              <button
                type="button"
                role="tab"
                data-testid="admin-tab-perma"
                aria-selected={activeTab === "perma"}
                onClick={() => setActiveTab("perma")}
                className={`min-h-[38px] px-4 rounded-lg text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  activeTab === "perma"
                    ? "bg-[#0B6E75] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>Diagnóstico PERMA+V ({kpis.total})</span>
              </button>
              <button
                type="button"
                role="tab"
                data-testid="admin-tab-familias"
                aria-selected={activeTab === "familias"}
                onClick={() => setActiveTab("familias")}
                className={`min-h-[38px] px-4 rounded-lg text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  activeTab === "familias"
                    ? "bg-[#D71765] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Participação das Famílias ({kpis.familyTotal})</span>
              </button>
            </div>

            {activeTab === "ecossistema" ? (
              <>
                {/* 4-Column Tabular KPI Strip — Ecossistema */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Total Captação Ecossistema
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                      {kpis.ecoTotal}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Parceiros da Educação
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#E83E8C]">
                      {kpis.partnerCount}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Escolas Piloto 2027
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#00B4D8]">
                      {kpis.pilotSchoolsCount}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Parceiros Ativos
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                      {kpis.activePartnersCount}
                    </p>
                  </div>
                </div>

                {/* Search & Category/Stage Filters */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <Search
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar por nome, escola, empresa, e-mail ou WhatsApp..."
                      className="w-full min-h-[42px] pl-10 pr-4 rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label="Filtrar por categoria"
                      value={ecoCategoryFilter}
                      onChange={(e) =>
                        setEcoCategoryFilter(e.target.value as EcosystemLeadCategory | "todos")
                      }
                      className="min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 text-xs font-semibold"
                    >
                      <option value="todos">Todas as categorias</option>
                      <option value="parceiro_educacao">Parceiro da Educação</option>
                      <option value="escola_piloto">Escola Piloto 2027</option>
                      <option value="institucional">Institucional</option>
                    </select>

                    <select
                      aria-label="Filtrar por estágio"
                      value={ecoStageFilter}
                      onChange={(e) =>
                        setEcoStageFilter(e.target.value as EcosystemLeadStage | "todos")
                      }
                      className="min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 text-xs font-semibold"
                    >
                      <option value="todos">Todos os estágios</option>
                      <option value="novo">Novo</option>
                      <option value="em_contato">Em Contato</option>
                      <option value="proposta">Em Proposta</option>
                      <option value="parceiro_ativo">Parceiro Ativo</option>
                    </select>
                  </div>
                </div>

                {/* Tabela Unificada de Parceiros & Escolas */}
                <div
                  data-testid="ecosystem-leads-table"
                  className="rounded-2xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 overflow-hidden"
                >
                  {loadingLeads ? (
                    <div className="p-12 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Carregando contatos do ecossistema...</span>
                    </div>
                  ) : filteredEcoLeads.length === 0 ? (
                    <div className="p-12 text-center space-y-3">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
                        <Building2 className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        Nenhum parceiro ou escola cadastrado ainda
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                        Sempre que alguém enviar interesse em “Quero ser Parceiro da Educação” ou se
                        candidatar às Escolas Piloto 2027, o registro aparecerá automaticamente nesta
                        tabela organizada.
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-slate-50 dark:bg-[#111622] border-b border-slate-200 dark:border-slate-800 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            <th className="px-4 py-3">Contato &amp; Organização</th>
                            <th className="px-4 py-3">Categoria</th>
                            <th className="px-4 py-3">Tipo de Apoio</th>
                            <th className="px-4 py-3">Estágio</th>
                            <th className="px-4 py-3">Data</th>
                            <th className="px-4 py-3 text-right">Ações</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                          {filteredEcoLeads.map((lead) => {
                            const catMeta = ECOSYSTEM_LEAD_CATEGORY_LABELS[lead.category];
                            const stageMeta = ECOSYSTEM_LEAD_STAGE_LABELS[lead.stage];
                            return (
                              <tr
                                key={lead.id}
                                className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors"
                              >
                                <td className="px-4 py-3.5 max-w-[260px]">
                                  <p className="font-semibold text-slate-900 dark:text-white text-sm">
                                    {lead.name}{" "}
                                    {lead.role && (
                                      <span className="text-xs font-normal text-slate-500">
                                        · {lead.role}
                                      </span>
                                    )}
                                  </p>
                                  <p className="font-semibold text-[#0B6E75] dark:text-[#2DD4BF] text-xs">
                                    {lead.organization}
                                    {lead.cityState ? ` · ${lead.cityState}` : ""}
                                  </p>
                                  <p className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                                    {lead.email}
                                    {lead.whatsapp ? ` · ${lead.whatsapp}` : ""}
                                  </p>
                                  {lead.message && (
                                    <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                                      “{lead.message}”
                                    </p>
                                  )}
                                </td>
                                <td className="px-4 py-3.5 whitespace-nowrap">
                                  <span
                                    className="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold text-white"
                                    style={{ backgroundColor: catMeta?.accentHex ?? "#0B6E75" }}
                                  >
                                    {catMeta?.label ?? lead.category}
                                  </span>
                                </td>
                                <td className="px-4 py-3.5 max-w-[220px] text-slate-700 dark:text-slate-200">
                                  {PARTNER_SUPPORT_TYPE_LABELS[lead.supportType] ?? lead.supportType}
                                </td>
                                <td className="px-4 py-3.5 whitespace-nowrap">
                                  <select
                                    aria-label={`Estágio de ${lead.name}`}
                                    disabled={updatingStageId === lead.id}
                                    value={lead.stage}
                                    onChange={(e) =>
                                      void handleUpdateEcoStage(
                                        lead.id,
                                        e.target.value as EcosystemLeadStage,
                                      )
                                    }
                                    className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer ${
                                      stageMeta?.badgeClass ?? ""
                                    }`}
                                  >
                                    <option value="novo">Novo</option>
                                    <option value="em_contato">Em Contato</option>
                                    <option value="proposta">Em Proposta</option>
                                    <option value="parceiro_ativo">Parceiro Ativo</option>
                                  </select>
                                </td>
                                <td className="px-4 py-3.5 font-mono tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                                  {new Date(lead.createdAt).toLocaleString("pt-BR", {
                                    day: "2-digit",
                                    month: "2-digit",
                                    year: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </td>
                                <td className="px-4 py-3.5 text-right whitespace-nowrap">
                                  <button
                                    type="button"
                                    onClick={() => void handleDeleteEcoLead(lead.id)}
                                    disabled={deletingId === lead.id}
                                    aria-label={`Remover lead ${lead.name}`}
                                    className="min-w-[34px] min-h-[34px] rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            ) : activeTab === "familias" ? (
              <>
                {/* 4-Column Tabular KPI Strip — Participação das Famílias */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Famílias Únicas Engajadas
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#D71765]">
                      {kpis.uniqueFamilies}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Consentimentos LGPD
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                      {kpis.lgpdConsentsCount}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Vídeos TED Assistidos
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0B6E75] dark:text-[#2DD4BF]">
                      {kpis.tedsWatchedCount}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Acesso 1-Clique Google
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                      {kpis.googleFamilyCount}
                    </p>
                  </div>
                </div>

                {/* Tabela de Participação das Famílias */}
                <div
                  data-testid="family-engagements-table"
                  className="rounded-2xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 overflow-hidden"
                >
                  {loadingLeads ? (
                    <div className="p-12 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Carregando relatórios da Ponte Família–Escola...</span>
                    </div>
                  ) : familyEngagements.length === 0 ? (
                    <div className="p-12 text-center space-y-3">
                      <div className="w-12 h-12 rounded-xl bg-pink-50 dark:bg-pink-950/30 flex items-center justify-center mx-auto text-[#D71765]">
                        <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        Nenhuma família registrada ainda
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                        Quando um familiar escanear o QR Code ou clicar no botão do PDF (Poema da
                        Roleta ou Cartão TED) e confirmar o acesso LGPD no Portal da Família, o
                        evento aparecerá automaticamente aqui.
                      </p>
                      <Link
                        to="/familia"
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-[#D71765] text-white text-xs font-semibold"
                      >
                        Abrir Portal da Família
                      </Link>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-slate-50 dark:bg-[#111622] border-b border-slate-200 dark:border-slate-800 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            <th className="px-4 py-3">Familiar &amp; Vínculo</th>
                            <th className="px-4 py-3">Evento</th>
                            <th className="px-4 py-3">Origem / Estudante</th>
                            <th className="px-4 py-3">Escola / Cidade</th>
                            <th className="px-4 py-3">Data</th>
                            <th className="px-4 py-3 text-right">Ações</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                          {familyEngagements.map((row) => (
                            <tr
                              key={row.id}
                              className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors"
                            >
                              <td className="px-4 py-3.5">
                                <p className="font-semibold text-slate-900 dark:text-white text-sm">
                                  {row.familyName}
                                </p>
                                <p className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                                  {row.email || "—"} · {row.relationshipRole} ({row.authProvider})
                                </p>
                              </td>
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#EFFCFB] dark:bg-teal-950/50 border border-[#BFE6E2] dark:border-teal-800 text-[11px] font-bold text-[#0B6E75] dark:text-[#2DD4BF]">
                                  {row.eventType}
                                </span>
                              </td>
                              <td className="px-4 py-3.5">
                                <p className="font-semibold text-slate-800 dark:text-slate-200">
                                  {row.fromStudentName || "Portal direto"}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  {row.giftKind} {row.tedId ? `· ${row.tedId}` : ""}
                                </p>
                              </td>
                              <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">
                                {row.schoolOrCity || "—"}
                              </td>
                              <td className="px-4 py-3.5 font-mono tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                                {new Date(row.createdAt).toLocaleString("pt-BR", {
                                  day: "2-digit",
                                  month: "2-digit",
                                  year: "2-digit",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </td>
                              <td className="px-4 py-3.5 text-right whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteFamilyEngagement(row.id)}
                                  disabled={deletingId === row.id}
                                  aria-label={`Remover registro familiar ${row.familyName}`}
                                  className="min-w-[34px] min-h-[34px] rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                {/* 4-Column Tabular KPI Strip — PERMA+V */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Total de Leads PERMA+V
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                      {kpis.total}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Testes Concluídos
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                      {kpis.completedCount}{" "}
                      <span className="text-xs font-normal text-slate-500">
                        ({kpis.completionRate}%)
                      </span>
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Índice Médio PERMA+V
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                      {kpis.avgScore !== null ? `${kpis.avgScore}%` : "—"}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Pilar Mais Demandado
                    </p>
                    <p className="mt-1 text-base font-bold text-[#C2410C] dark:text-[#FDBA74] truncate">
                      {kpis.topFocus}
                    </p>
                  </div>
                </div>

                {/* Search & Status Filter Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <Search
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar por nome, e-mail ou pilar prioritário..."
                      className="w-full min-h-[42px] pl-10 pr-4 rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                    />
                  </div>

                  <div
                    role="tablist"
                    aria-label="Filtrar leads por status"
                    className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 self-start"
                  >
                    {(
                      [
                        { id: "todos", label: "Todos" },
                        { id: "concluido", label: "Concluídos" },
                        { id: "iniciado", label: "Iniciados" },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={statusFilter === tab.id}
                        onClick={() => setStatusFilter(tab.id)}
                        className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          statusFilter === tab.id
                            ? "bg-[#0F766E] text-white"
                            : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* High-Density Data Table */}
                <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 overflow-hidden">
                  {loadingLeads ? (
                    <div className="p-12 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Carregando registros...</span>
                    </div>
                  ) : filteredLeads.length === 0 ? (
                    <div className="p-12 text-center space-y-3">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
                        <Users className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        Nenhum registro encontrado
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                        Assim que alguém preencher o nome e e-mail no Teste Científico da Felicidade
                        na página inicial, os dados aparecerão automaticamente aqui para exportação.
                      </p>
                      <Link
                        to="/#diagnostico-perma"
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-[#0F766E] text-white text-xs font-semibold"
                      >
                        Abrir Teste Científico da Felicidade
                      </Link>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-slate-50 dark:bg-[#111622] border-b border-slate-200 dark:border-slate-800 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            <th className="px-4 py-3">Participante</th>
                            <th className="px-4 py-3">Data</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Geral</th>
                            <th className="px-4 py-3 text-right">P·E·R·M·A·V</th>
                            <th className="px-4 py-3">Foco &amp; Recomendação</th>
                            <th className="px-4 py-3 text-right">Ações</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                          {filteredLeads.map((lead) => {
                            const zone = lead.overallZone ? ZONE_LABELS[lead.overallZone] : null;
                            return (
                              <tr
                                key={lead.id}
                                className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors"
                              >
                                <td className="px-4 py-3.5">
                                  <p className="font-semibold text-slate-900 dark:text-white text-sm">
                                    {lead.name}
                                  </p>
                                  <p className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                                    {lead.email}
                                  </p>
                                </td>
                                <td className="px-4 py-3.5 font-mono tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                                  {new Date(lead.updatedAt || lead.createdAt).toLocaleString("pt-BR", {
                                    day: "2-digit",
                                    month: "2-digit",
                                    year: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </td>
                                <td className="px-4 py-3.5 whitespace-nowrap">
                                  {lead.status === "concluido" ? (
                                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                      Concluído
                                    </span>
                                  ) : (
                                    <span className="text-amber-700 dark:text-amber-400 font-semibold">
                                      Iniciado
                                    </span>
                                  )}
                                </td>
                                <td className="px-4 py-3.5 text-right font-mono tabular-nums whitespace-nowrap">
                                  {lead.overallScore !== null ? (
                                    <div>
                                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                                        {lead.overallScore}%
                                      </span>
                                      {zone && (
                                        <span
                                          className="block text-[10px] font-semibold"
                                          style={{ color: zone.hex }}
                                        >
                                          {zone.label}
                                        </span>
                                      )}
                                    </div>
                                  ) : (
                                    <span className="text-slate-400">—</span>
                                  )}
                                </td>
                                <td className="px-4 py-3.5 text-right font-mono tabular-nums text-[11px] text-slate-600 dark:text-slate-300 whitespace-nowrap">
                                  {lead.scores.P !== null
                                    ? `${lead.scores.P} · ${lead.scores.E} · ${lead.scores.R} · ${lead.scores.M} · ${lead.scores.A} · ${lead.scores.V}`
                                    : "—"}
                                </td>
                                <td className="px-4 py-3.5 max-w-[260px]">
                                  {lead.topFocusPillar ? (
                                    <div>
                                      <p className="font-semibold text-slate-900 dark:text-white truncate">
                                        {lead.topFocusPillar}
                                      </p>
                                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                        {lead.recommendedAxis || lead.recommendedModule || ""}
                                      </p>
                                    </div>
                                  ) : (
                                    <span className="text-slate-400">—</span>
                                  )}
                                </td>
                                <td className="px-4 py-3.5 text-right whitespace-nowrap">
                                  <button
                                    type="button"
                                    onClick={() => void handleDeletePermaLead(lead.id)}
                                    disabled={deletingId === lead.id}
                                    aria-label={`Remover lead ${lead.name}`}
                                    className="min-w-[34px] min-h-[34px] rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
