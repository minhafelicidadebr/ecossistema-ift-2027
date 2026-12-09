import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { AuthProvider as Nr1AuthProvider } from "@nr1/hooks/AuthProvider";
import AppLayout from "@nr1/components/AppLayout";
import AppShell from "@nr1/components/app/AppShell";
import { DEFAULT_SYNTHETIC_PILOT_ORG, saveSyntheticPilotOrg } from "@nr1/lib/runtime/syntheticPilotSession";

// Public & Institutional NR-1 Pages
const HomePage = lazy(() => import("@nr1/pages/HomePage"));
const NR1CopsoqPage = lazy(() => import("@nr1/pages/NR1CopsoqPage"));
const DriversPage = lazy(() => import("@nr1/pages/DriversPage"));
const DriverWorldPage = lazy(() => import("@nr1/pages/DriverWorldPage"));
const LibraryPage = lazy(() => import("@nr1/pages/LibraryPage"));
const SalesPage = lazy(() => import("@nr1/pages/SalesPage"));
const SaasGoLivePlanPage = lazy(() => import("@nr1/pages/SaasGoLivePlanPage"));
const AboutPage = lazy(() => import("@nr1/pages/AboutPage"));
const ProfilePage = lazy(() => import("@nr1/pages/ProfilePage"));
const AuthPage = lazy(() => import("@nr1/pages/AuthPage"));
const RespondPage = lazy(() => import("@nr1/pages/RespondPage"));
const SignupIndexPage = lazy(() => import("@nr1/pages/signup/SignupIndexPage"));
const SignupCollaboratorPage = lazy(() => import("@nr1/pages/signup/SignupCollaboratorPage"));
const SignupManagerPage = lazy(() => import("@nr1/pages/signup/SignupManagerPage"));
const SignupSstPage = lazy(() => import("@nr1/pages/signup/SignupSstPage"));

// Operational Console NR-1 Modules (15 full workspaces)
const DashboardPage = lazy(() => import("@nr1/pages/app/DashboardPage"));
const CompanyPage = lazy(() => import("@nr1/pages/app/CompanyPage"));
const UnitsPage = lazy(() => import("@nr1/pages/app/UnitsPage"));
const CyclesPage = lazy(() => import("@nr1/pages/app/CyclesPage"));
const WorkAnalysisPage = lazy(() => import("@nr1/pages/app/WorkAnalysisPage"));
const AetAnalysisPage = lazy(() => import("@nr1/pages/app/AetAnalysisPage"));
const RiskPage = lazy(() => import("@nr1/pages/app/RiskPage"));
const CriteriaEnginePage = lazy(() => import("@nr1/pages/app/CriteriaEnginePage"));
const ControlsPage = lazy(() => import("@nr1/pages/app/ControlsPage"));
const ActionsPage = lazy(() => import("@nr1/pages/app/ActionsPage"));
const DocumentsPage = lazy(() => import("@nr1/pages/app/DocumentsPage"));
const EstrategiaPage = lazy(() => import("@nr1/pages/app/EstrategiaPage"));
const GovernancePage = lazy(() => import("@nr1/pages/app/GovernancePage"));
const ExternalReadinessWorkspacePage = lazy(() => import("@nr1/pages/app/ExternalReadinessWorkspacePage"));
const TogafMacroWaveWorkspacePage = lazy(() => import("@nr1/pages/app/TogafMacroWaveWorkspacePage"));

function Nr1LoadingFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-background text-muted-foreground text-sm">
      Carregando módulo NR-1 da Felicidade...
    </div>
  );
}

function Nr1DemoLauncher() {
  const navigate = useNavigate();
  useEffect(() => {
    saveSyntheticPilotOrg({
      name: DEFAULT_SYNTHETIC_PILOT_ORG.name,
      cnpj: DEFAULT_SYNTHETIC_PILOT_ORG.cnpj ?? undefined,
      sectors: DEFAULT_SYNTHETIC_PILOT_ORG.sectors,
      headcount: DEFAULT_SYNTHETIC_PILOT_ORG.headcount,
      size_band: DEFAULT_SYNTHETIC_PILOT_ORG.size_band,
      responsible_name: DEFAULT_SYNTHETIC_PILOT_ORG.responsible_name,
      responsible_email: DEFAULT_SYNTHETIC_PILOT_ORG.responsible_email,
    });
    navigate("/playbook-nr1/app", { replace: true });
  }, [navigate]);

  return <Nr1LoadingFallback />;
}

export default function Nr1AreaRoot() {
  return (
    <Nr1AuthProvider>
      <div className="nr1-area min-h-screen bg-background text-foreground">
        <AppLayout>
          <Suspense fallback={<Nr1LoadingFallback />}>
            <Routes>
              <Route index element={<HomePage />} />
              <Route path="demo" element={<Nr1DemoLauncher />} />
              <Route path="nr1-copsoq" element={<NR1CopsoqPage />} />
              <Route path="drivers" element={<DriversPage />} />
              <Route path="drivers/:slug" element={<DriverWorldPage />} />
              <Route path="library" element={<LibraryPage />} />
              <Route path="planos" element={<SalesPage />} />
              <Route path="plano-saas" element={<SaasGoLivePlanPage />} />
              <Route path="sobre" element={<AboutPage />} />
              <Route path="perfil" element={<ProfilePage />} />
              <Route path="auth" element={<AuthPage />} />
              <Route path="signup" element={<SignupIndexPage />} />
              <Route path="signup/collaborator" element={<SignupCollaboratorPage />} />
              <Route path="signup/manager" element={<SignupManagerPage />} />
              <Route path="signup/sst" element={<SignupSstPage />} />
              <Route path="respond/:token" element={<RespondPage />} />

              {/* Operational Console /playbook-nr1/app/* */}
              <Route path="app" element={<AppShell />}>
                <Route index element={<DashboardPage />} />
                <Route path="company" element={<CompanyPage />} />
                <Route path="units" element={<UnitsPage />} />
                <Route path="cycles" element={<CyclesPage />} />
                <Route path="work-analysis" element={<WorkAnalysisPage />} />
                <Route path="aet" element={<AetAnalysisPage />} />
                <Route path="risk" element={<RiskPage />} />
                <Route path="criteria" element={<CriteriaEnginePage />} />
                <Route path="controls" element={<ControlsPage />} />
                <Route path="actions" element={<ActionsPage />} />
                <Route path="documents" element={<DocumentsPage />} />
                <Route path="estrategia" element={<EstrategiaPage />} />
                <Route path="governance" element={<GovernancePage />} />
                <Route path="external-readiness" element={<ExternalReadinessWorkspacePage />} />
                <Route path="togaf-macro-wave" element={<TogafMacroWaveWorkspacePage />} />
              </Route>

              <Route path="*" element={<Navigate to="/playbook-nr1" replace />} />
            </Routes>
          </Suspense>
        </AppLayout>
      </div>
    </Nr1AuthProvider>
  );
}
