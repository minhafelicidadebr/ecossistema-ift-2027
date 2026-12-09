import { Suspense, type ReactElement } from "react";
import { lazyWithRetry as lazy } from "@/lib/lazyWithRetry";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import ErrorBoundary from "@/components/ErrorBoundary";
import RequireAuth from "@/components/routing/RequireAuth";
import RequireRole from "@/components/routing/RequireRole";
import RequireInstitutionalRole from "@/components/routing/RequireInstitutionalRole";
import RequireGuardianConsent from "@/components/routing/RequireGuardianConsent";
import RequireFeature from "@/components/routing/RequireFeature";
import OfflineBanner from "@/components/pwa/OfflineBanner";
import { DashboardContextProvider } from "@/contexts/DashboardContext";
import { FirebaseProvider } from "@/contexts/FirebaseContext";
import { DemoSandboxProvider } from "@/demo/DemoSandboxContext";
import DemoAccessModal from "@/demo/DemoAccessModal";
import UnifiedAlegriaDock from "@/components/unified-home/UnifiedAlegriaDock";
import AcademyCelebrationOverlay from "@/components/youth-academy/AcademyCelebrationOverlay";
import { ExperimentationOfferController } from "@/components/conversion/ExperimentationOfferModal";

const queryClient = new QueryClient();

const LandingPage = lazy(() => import("./pages/LandingPage"));
const HomeV2PrototypePage = lazy(() => import("./pages/HomeV2PrototypePage"));
const CienciaBemEstarPage = lazy(() => import("./pages/CienciaBemEstarPage"));
const PropositoMetodologicoPage = lazy(() => import("./pages/PropositoMetodologicoPage"));
const EscolasLandingPage = lazy(() => import("./pages/EscolasLandingPage"));
const SaasAuditReportPage = lazy(() => import("./pages/SaasAuditReportPage"));
const AcceptInvitePage = lazy(() => import("./pages/AcceptInvitePage"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const ModulePage = lazy(() => import("./pages/ModulePage"));
const QuizPage = lazy(() => import("./pages/QuizPage"));
const FlashcardsPage = lazy(() => import("./pages/FlashcardsPage"));
const EvidencePage = lazy(() => import("./pages/EvidencePage"));
const SimulatorPage = lazy(() => import("./pages/SimulatorPage"));
const DebatePage = lazy(() => import("./pages/DebatePage"));
const PoetryPage = lazy(() => import("./pages/PoetryPage"));
const CoDesignPage = lazy(() => import("./pages/CoDesignPage"));
const AlegriaPage = lazy(() => import("./pages/AlegriaPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const BreathingPage = lazy(() => import("./pages/BreathingPage"));
const LifeWheelPage = lazy(() => import("./pages/LifeWheelPage"));
const GratitudePage = lazy(() => import("./pages/GratitudePage"));
const MemoryGamePage = lazy(() => import("./pages/MemoryGamePage"));
const MindMapPage = lazy(() => import("./pages/MindMapPage"));
const EmotionTrackerPage = lazy(() => import("./pages/EmotionTrackerPage"));
const Challenge21Page = lazy(() => import("./pages/Challenge21Page"));
const HypothesisLabPage = lazy(() => import("./pages/HypothesisLabPage"));
const SocialMissionsPage = lazy(() => import("./pages/SocialMissionsPage"));
const SubscriptionPage = lazy(() => import("./pages/SubscriptionPage"));
const ConstellationPage = lazy(() => import("./pages/ConstellationPage"));
const CognitiveMirrorPage = lazy(() => import("./pages/CognitiveMirrorPage"));
const FutureSelfPage = lazy(() => import("./pages/FutureSelfPage"));
const SignatureStrengthsPage = lazy(() => import("./pages/SignatureStrengthsPage"));
const AcademiaFelicidadePage = lazy(() => import("./pages/AcademiaFelicidadePage"));
const PermaStudioPage = lazy(() => import("./pages/PermaStudioPage"));
const ArtigosInterativosPage = lazy(() => import("./pages/ArtigosInterativosPage"));
const GuardianConsentPage = lazy(() => import("./pages/GuardianConsentPage"));
const GuardianDecisionPage = lazy(() => import("./pages/GuardianDecisionPage"));
const BirthDateCompletionPage = lazy(() => import("./pages/BirthDateCompletionPage"));
const OrgDashboardPage = lazy(() => import("./pages/OrgDashboardPage"));
// UX-3: painel escolar autenticado (D33/D43 — singular, para não colidir com a
// landing pública `/escolas`).
const SchoolDashboardPage = lazy(() => import("./pages/SchoolDashboardPage"));
// UX-3 (§D3/D51): `/admin` deixou de ser o painel docente e passou a ser a
// Landing Administrativa da plataforma.
const AdminOperacaoPage = lazy(() => import("./pages/AdminOperacaoPage"));
const AdminLeadsPage = lazy(() => import("./pages/AdminLeadsPage"));
// UX-1: entrada canônica autenticada. Resolve o painel do papel em um único
// ponto (contrato DASHBOARD-ROUTE-MAP §"Redirecionamento canônico").
const RoleHomeRedirect = lazy(() => import("./pages/RoleHomeRedirect"));
const SubscriptionSuccessPage = lazy(() => import("./pages/SubscriptionSuccessPage"));
const SubscriptionPendingPage = lazy(() => import("./pages/SubscriptionPendingPage"));
const DemoSandboxPage = lazy(() => import("./demo/DemoSandboxPage"));
const ProvinhaAlegriaPage = lazy(() => import("./pages/ProvinhaAlegriaPage"));
const MuralGentilezasPage = lazy(() => import("./pages/MuralGentilezasPage"));
const SociedadeFelizPage = lazy(() => import("./pages/SociedadeFelizPage"));
const CidadeFelizStudioPage = lazy(() => import("./pages/CidadeFelizStudioPage"));
const BrasiliaCidadeFelizPage = lazy(() => import("./pages/BrasiliaCidadeFelizPage"));
const EstudioEducadorIaPage = lazy(() => import("./pages/EstudioEducadorIaPage"));
const KnowledgeGovernancePage = lazy(() => import("./pages/KnowledgeGovernancePage"));
const FamilyPortalPage = lazy(() => import("./pages/FamilyPortalPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Área Unificada: Curso Ciência da Felicidade (7 Eixos + Laboratório + Painel)
const CursoAreaLayout = lazy(() => import("./curso/CursoAreaLayout"));
const CursoIndexPage = lazy(() => import("./curso/pages/Index"));
const CursoOverviewPage = lazy(() => import("./curso/pages/CoursePage"));
const CursoAxis1LandingPage = lazy(() => import("./curso/pages/Axis1LandingPage"));
const CursoAxis1Page = lazy(() => import("./curso/pages/Axis1Page"));
const CursoAxis2LandingPage = lazy(() => import("./curso/pages/Axis2LandingPage"));
const CursoAxis2Page = lazy(() => import("./curso/pages/Axis2Page"));
const CursoAxis3LandingPage = lazy(() => import("./curso/pages/Axis3LandingPage"));
const CursoAxis3Page = lazy(() => import("./curso/pages/Axis3Page"));
const CursoAxis4LandingPage = lazy(() => import("./curso/pages/Axis4LandingPage"));
const CursoAxis4Page = lazy(() => import("./curso/pages/Axis4Page"));
const CursoAxis5LandingPage = lazy(() => import("./curso/pages/Axis5LandingPage"));
const CursoAxis5Page = lazy(() => import("./curso/pages/Axis5Page"));
const CursoAxis6LandingPage = lazy(() => import("./curso/pages/Axis6LandingPage"));
const CursoAxis6Page = lazy(() => import("./curso/pages/Axis6Page"));
const CursoAxis7LandingPage = lazy(() => import("./curso/pages/Axis7LandingPage"));
const CursoAxis7Page = lazy(() => import("./curso/pages/Axis7Page"));
const CursoUserDashboard = lazy(() => import("./curso/pages/UserDashboard"));
const CursoTeacherDashboard = lazy(() => import("./curso/pages/TeacherDashboard"));
const CursoLabPage = lazy(() => import("./curso/pages/LabPage"));
const CursoTedStudioPage = lazy(() => import("./curso/pages/CursoTedStudioPage"));
const CursoInteractiveArticlesPage = lazy(() => import("./curso/pages/CursoInteractiveArticlesPage"));
const CursoBreathingToolPage = lazy(() => import("./curso/pages/lab/BreathingToolPage"));
const CursoLifeWheelToolPage = lazy(() => import("./curso/pages/lab/LifeWheelToolPage"));
const CursoGratitudeToolPage = lazy(() => import("./curso/pages/lab/GratitudeToolPage"));
const CursoMemoryToolPage = lazy(() => import("./curso/pages/lab/MemoryToolPage"));
const CursoMindMapToolPage = lazy(() => import("./curso/pages/lab/MindMapToolPage"));
const CursoEmotionToolPage = lazy(() => import("./curso/pages/lab/EmotionToolPage"));
const CursoChallenge21ToolPage = lazy(() => import("./curso/pages/lab/Challenge21ToolPage"));
const CursoHypothesisToolPage = lazy(() => import("./curso/pages/lab/HypothesisToolPage"));
const CursoMissionsToolPage = lazy(() => import("./curso/pages/lab/MissionsToolPage"));

// Área Reservada 03: NR-1 da Felicidade · Playbook GRO/PGR (Bounded Context Isolado)
const Nr1AreaRoot = lazy(() => import("./nr1/Nr1AreaRoot"));

const RouteFallback = () => (
  <div className="min-h-screen bg-background" aria-busy="true" />
);

type AppRole = "student" | "teacher" | "manager";
type PrivateRoute = {
  path: string;
  element: ReactElement;
  roles?: AppRole[];
  /** Canonical feature key (subscription_plans.features) required to access this route server-side. */
  feature?: string;
};

// Rotas de experimentação pedagógica aberta (Modo Demonstração sem cadastro):
// Não exigem criação de conta nem coletam PII de menores quando acessadas como
// visitante; se o usuário estiver logado, seu progresso continua sendo salvo
// normalmente. Mantém os painéis institucionais e dados pessoais atrás de
// RequireAuth + RequireGuardianConsent (LGPD Art. 14).
const openLearningRoutes: { path: string; element: ReactElement }[] = [
  { path: "/module/:id", element: <ModulePage /> },
  { path: "/quiz", element: <QuizPage /> },
  { path: "/flashcards", element: <FlashcardsPage /> },
  { path: "/evidence", element: <EvidencePage /> },
  { path: "/simulator", element: <SimulatorPage /> },
  { path: "/debate", element: <DebatePage /> },
  { path: "/poetry", element: <PoetryPage /> },
  { path: "/codesign", element: <CoDesignPage /> },
  { path: "/alegria", element: <AlegriaPage /> },
  { path: "/breathing", element: <BreathingPage /> },
  { path: "/lifewheel", element: <LifeWheelPage /> },
  { path: "/gratitude", element: <GratitudePage /> },
  { path: "/memory", element: <MemoryGamePage /> },
  { path: "/mindmap", element: <MindMapPage /> },
  { path: "/emotions", element: <EmotionTrackerPage /> },
  { path: "/challenge21", element: <Challenge21Page /> },
  { path: "/hypothesis", element: <HypothesisLabPage /> },
  { path: "/missions", element: <SocialMissionsPage /> },
  { path: "/constellation", element: <ConstellationPage /> },
  { path: "/mirror", element: <CognitiveMirrorPage /> },
  { path: "/future-self", element: <FutureSelfPage /> },
  { path: "/strengths", element: <SignatureStrengthsPage /> },
  { path: "/academia-felicidade", element: <AcademiaFelicidadePage /> },
  { path: "/perma", element: <PermaStudioPage /> },
  { path: "/artigos-interativos", element: <ArtigosInterativosPage /> },
  { path: "/artigos-interativos/:articleId", element: <ArtigosInterativosPage /> },
  { path: "/provinha-da-alegria", element: <ProvinhaAlegriaPage /> },
  { path: "/provinha-da-alegria/:track/:moduleId", element: <ProvinhaAlegriaPage /> },
];

// Rotas privadas com conta pessoal, assinatura ou dados institucionais:
// permanecem rigorosamente protegidas por RequireAuth + RequireGuardianConsent.
const privateRoutes: PrivateRoute[] = [
  // Entrada canônica: redireciona para a home do papel.
  { path: "/inicio", element: <RoleHomeRedirect /> },
  // UX-4: `/alunos` é a home canônica do estudante. `/dashboard` permanece como
  // redirecionador por compatibilidade (e-mails, bookmarks, testes existentes).
  { path: "/alunos", element: <DashboardPage /> },
  { path: "/dashboard", element: <RoleHomeRedirect /> },
  // UX-3 (§D3/D51): `/admin` é a Landing Administrativa da plataforma.
  // Protegida por RequireInstitutionalRole (papéis de membership, não de
  // aplicação). O guard vive no render abaixo, não no campo `roles` da rota.
  { path: "/admin", element: <RequireInstitutionalRole allowedRoles={["platform_admin"]}><AdminOperacaoPage /></RequireInstitutionalRole> },
  { path: "/professores", element: <AdminPage />, roles: ["teacher", "manager"] },
  { path: "/profile", element: <ProfilePage /> },
  { path: "/subscription", element: <SubscriptionPage /> },
  {
    path: "/org",
    element: (
      <RequireInstitutionalRole allowedRoles={["platform_admin", "org_admin"]}>
        <OrgDashboardPage />
      </RequireInstitutionalRole>
    ),
  },
  {
    path: "/escola/:schoolId",
    element: (
      <RequireInstitutionalRole allowedRoles={["platform_admin", "org_admin", "school_admin"]}>
        <SchoolDashboardPage />
      </RequireInstitutionalRole>
    ),
  },
];

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <FirebaseProvider>
        <DashboardContextProvider>
          <DemoSandboxProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <OfflineBanner />
            <BrowserRouter>
              <ScrollToTop />
              <DemoAccessModal />
              <ExperimentationOfferController />
              <UnifiedAlegriaDock />
              <AcademyCelebrationOverlay />
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/home-v2" element={<HomeV2PrototypePage />} />
                  <Route path="/sociedade-feliz" element={<SociedadeFelizPage />} />
                  <Route path="/cidade-feliz-studio" element={<CidadeFelizStudioPage />} />
                  <Route path="/brasilia" element={<BrasiliaCidadeFelizPage />} />
                  <Route path="/estudio-educador-ia" element={<EstudioEducadorIaPage />} />
                  <Route path="/ciencia-do-bem-estar" element={<CienciaBemEstarPage />} />
                  <Route path="/proposito-metodologico" element={<PropositoMetodologicoPage />} />
                  <Route path="/proposito" element={<PropositoMetodologicoPage />} />
                  <Route path="/demonstracao" element={<DemoSandboxPage />} />
                  <Route path="/demonstracao/:perfil" element={<DemoSandboxPage />} />
                  <Route path="/escolas" element={<EscolasLandingPage />} />
                  <Route path="/mural-gentilezas" element={<MuralGentilezasPage />} />
                  <Route path="/familia" element={<FamilyPortalPage />} />
                  <Route path="/familia/convite" element={<FamilyPortalPage />} />
                  <Route path="/admin/leads" element={<AdminLeadsPage />} />
                <Route path="/governanca-matriz" element={<KnowledgeGovernancePage />} />
                <Route path="/matriz-inteligencia" element={<KnowledgeGovernancePage />} />
                <Route path="/auditoria-saas" element={<SaasAuditReportPage />} />
                <Route path="/aceitar-convite" element={<AcceptInvitePage />} />
                <Route path="/auth" element={<AuthPage />} />
                {/* TRUST-1.6 (R06): vista pelo RESPONSÁVEL, não pelo estudante — o
                token é a credencial, nunca exige conta/sessão. Fora de
                RequireAuth de propósito. */}
                <Route path="/autorizacao-responsavel" element={<GuardianDecisionPage />} />
                <Route
                  path="/consentimento-responsavel"
                  element={
                    <RequireAuth>
                      <GuardianConsentPage />
                    </RequireAuth>
                  }
                />
                {/* Captura de data de nascimento para contas legadas (sem birth_date).
                Atrás de RequireAuth, mas FORA do gate de consentimento — senão o
                próprio needs_birth_date redirecionaria de volta em loop. */}
                <Route
                  path="/completar-cadastro"
                  element={
                    <RequireAuth>
                      <BirthDateCompletionPage />
                    </RequireAuth>
                  }
                />
                {/* Retorno do checkout: atrás de RequireAuth, mas fora do gate de
                consentimento — quem acabou de pagar não deve ser bloqueado
                aqui. A ativação real é confirmada via get_my_plan/webhook. */}
                <Route
                  path="/assinatura/sucesso"
                  element={
                    <RequireAuth>
                      <SubscriptionSuccessPage />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/assinatura/pendente"
                  element={
                    <RequireAuth>
                      <SubscriptionPendingPage />
                    </RequireAuth>
                  }
                />
                {openLearningRoutes.map((route) => (
                  <Route key={route.path} path={route.path} element={route.element} />
                ))}
                {privateRoutes.map((route) => (
                  <Route
                    key={route.path}
                    path={route.path}
                    element={
                      <RequireAuth>
                        <RequireGuardianConsent>
                          {route.roles ? (
                            <RequireRole allowedRoles={route.roles}>{route.element}</RequireRole>
                          ) : route.feature ? (
                            <RequireFeature feature={route.feature}>{route.element}</RequireFeature>
                          ) : (
                            route.element
                          )}
                        </RequireGuardianConsent>
                      </RequireAuth>
                    }
                  />
                ))}
                {/* Área Unificada: Curso Ciência da Felicidade (7 Eixos) — experimentação aberta nos eixos, painel e laboratório */}
                <Route path="/ciencia-da-felicidade" element={<CursoAreaLayout />}>
                  <Route index element={<CursoIndexPage />} />
                  <Route path="curso" element={<CursoOverviewPage />} />
                  <Route path="eixo-1" element={<CursoAxis1LandingPage />} />
                  <Route path="eixo-2" element={<CursoAxis2LandingPage />} />
                  <Route path="eixo-3" element={<CursoAxis3LandingPage />} />
                  <Route path="eixo-4" element={<CursoAxis4LandingPage />} />
                  <Route path="eixo-5" element={<CursoAxis5LandingPage />} />
                  <Route path="eixo-6" element={<CursoAxis6LandingPage />} />
                  <Route path="eixo-7" element={<CursoAxis7LandingPage />} />
                  <Route path="eixo-1/aprender" element={<CursoAxis1Page />} />
                  <Route path="eixo-2/aprender" element={<CursoAxis2Page />} />
                  <Route path="eixo-3/aprender" element={<CursoAxis3Page />} />
                  <Route path="eixo-4/aprender" element={<CursoAxis4Page />} />
                  <Route path="eixo-5/aprender" element={<CursoAxis5Page />} />
                  <Route path="eixo-6/aprender" element={<CursoAxis6Page />} />
                  <Route path="eixo-7/aprender" element={<CursoAxis7Page />} />
                  <Route path="painel" element={<CursoUserDashboard />} />
                  <Route
                    path="docente"
                    element={
                      <RequireAuth>
                        <RequireGuardianConsent>
                          <RequireRole allowedRoles={["teacher", "manager"]}>
                            <CursoTeacherDashboard />
                          </RequireRole>
                        </RequireGuardianConsent>
                      </RequireAuth>
                    }
                  />
                  <Route path="artigos" element={<CursoInteractiveArticlesPage />} />
                  <Route path="artigos/:articleId" element={<CursoInteractiveArticlesPage />} />
                  <Route path="ted" element={<CursoTedStudioPage />} />
                  <Route path="lab" element={<CursoLabPage />} />
                  <Route path="lab/respiracao" element={<CursoBreathingToolPage />} />
                  <Route path="lab/roda-da-vida" element={<CursoLifeWheelToolPage />} />
                  <Route path="lab/gratidao" element={<CursoGratitudeToolPage />} />
                  <Route path="lab/memoria" element={<CursoMemoryToolPage />} />
                  <Route path="lab/mapa-mental" element={<CursoMindMapToolPage />} />
                  <Route path="lab/termometro" element={<CursoEmotionToolPage />} />
                  <Route path="lab/desafio-21" element={<CursoChallenge21ToolPage />} />
                  <Route path="lab/hipoteses" element={<CursoHypothesisToolPage />} />
                  <Route path="lab/missoes" element={<CursoMissionsToolPage />} />
                </Route>
                {/* Área Reservada 03: NR-1 da Felicidade (Playbook GRO/PGR · 32 páginas & 15 módulos) */}
                <Route path="/playbook-nr1/*" element={<Nr1AreaRoot />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
        </DemoSandboxProvider>
        </DashboardContextProvider>
      </FirebaseProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
