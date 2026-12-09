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
import RecoveredRoutePage from "@/pages/RecoveredRoutePage";

const queryClient = new QueryClient();

const LandingPage = lazy(() => import("./pages/LandingPage"));
const CienciaBemEstarPage = lazy(() => import("./pages/CienciaBemEstarPage"));
const EscolasLandingPage = lazy(() => import("./pages/EscolasLandingPage"));
const DemoSandboxPage = lazy(() => import("./demo/DemoSandboxPage"));
const ProvinhaAlegriaPage = lazy(() => import("./pages/ProvinhaAlegriaPage"));
const MuralGentilezasPage = lazy(() => import("./pages/MuralGentilezasPage"));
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

// Área Reservada 03: NR-1 da Felicidade
const Nr1AreaRoot = lazy(() => import("./nr1/Nr1AreaRoot"));

const RouteFallback = () => (
  <div className="min-h-screen bg-background" aria-busy="true" />
);

type AppRole = "student" | "teacher" | "manager";
type PrivateRoute = {
  path: string;
  element: ReactElement;
  roles?: AppRole[];
  feature?: string;
};

const openLearningRoutes: { path: string; element: ReactElement }[] = [
  {
    path: "/module/:id",
    element: (
      <RecoveredRoutePage
        title="Módulos de Ciência do Bem-Estar"
        description="Acesse a trilha completa de aulas, atividades e práticas guiadas pelo Modo Demonstração ou pelo Curso de 7 Eixos."
        primaryCta={{ label: "Abrir Modo Demonstração", to: "/demonstracao" }}
      />
    ),
  },
  { path: "/breathing", element: <CursoBreathingToolPage /> },
  { path: "/lifewheel", element: <CursoLifeWheelToolPage /> },
  { path: "/gratitude", element: <CursoGratitudeToolPage /> },
  { path: "/memory", element: <CursoMemoryToolPage /> },
  { path: "/mindmap", element: <CursoMindMapToolPage /> },
  { path: "/emotions", element: <CursoEmotionToolPage /> },
  { path: "/challenge21", element: <CursoChallenge21ToolPage /> },
  { path: "/hypothesis", element: <CursoHypothesisToolPage /> },
  { path: "/missions", element: <CursoMissionsToolPage /> },
  { path: "/artigos-interativos", element: <CursoInteractiveArticlesPage /> },
  { path: "/artigos-interativos/:articleId", element: <CursoInteractiveArticlesPage /> },
  { path: "/provinha-da-alegria", element: <ProvinhaAlegriaPage /> },
  { path: "/provinha-da-alegria/:track/:moduleId", element: <ProvinhaAlegriaPage /> },
  {
    path: "/academia-felicidade",
    element: (
      <RecoveredRoutePage
        title="Academia da Felicidade"
        description="Explore os laboratórios práticos, palestras TED curadas e artigos interativos da plataforma."
        primaryCta={{ label: "Ir para o Laboratório", to: "/ciencia-da-felicidade/lab" }}
      />
    ),
  },
  {
    path: "/perma",
    element: (
      <RecoveredRoutePage
        title="Estúdio PERMA+V"
        description="Faça seu diagnóstico PERMA+V na página inicial ou pratique as microintervenções do Laboratório."
        primaryCta={{ label: "Ir para a Página Inicial", to: "/" }}
      />
    ),
  },
  {
    path: "/alegria",
    element: (
      <RecoveredRoutePage
        title="Tutora AlegrIA"
        description="Use o botão flutuante da AlegrIA no canto inferior direito para conversar com a tutora em qualquer página."
        primaryCta={{ label: "Explorar Ciência do Bem-Estar", to: "/ciencia-do-bem-estar" }}
      />
    ),
  },
];

const privateRoutes: PrivateRoute[] = [
  { path: "/inicio", element: <CursoUserDashboard /> },
  { path: "/alunos", element: <CursoUserDashboard /> },
  { path: "/dashboard", element: <CursoUserDashboard /> },
  {
    path: "/admin",
    element: (
      <RequireInstitutionalRole allowedRoles={["platform_admin"]}>
        <RecoveredRoutePage
          title="Painel Administrativo"
          description="Área administrativa institucional da plataforma Minha Felicidade."
        />
      </RequireInstitutionalRole>
    ),
  },
  { path: "/professores", element: <CursoTeacherDashboard />, roles: ["teacher", "manager"] },
  {
    path: "/profile",
    element: (
      <RecoveredRoutePage
        title="Meu Perfil"
        description="Gerencie seu progresso e jornada no painel de aprendizagem."
        primaryCta={{ label: "Ir para o Painel", to: "/ciencia-da-felicidade/painel" }}
      />
    ),
  },
  {
    path: "/subscription",
    element: (
      <RecoveredRoutePage
        title="Planos e Assinatura"
        description="Consulte os planos institucionais e escolares disponíveis."
        primaryCta={{ label: "Ver Planos Escolares", to: "/escolas" }}
      />
    ),
  },
  {
    path: "/org",
    element: (
      <RequireInstitutionalRole allowedRoles={["platform_admin", "org_admin"]}>
        <RecoveredRoutePage
          title="Painel da Rede"
          description="Visão institucional de redes e secretarias parceiras."
        />
      </RequireInstitutionalRole>
    ),
  },
  {
    path: "/escola/:schoolId",
    element: (
      <RequireInstitutionalRole allowedRoles={["platform_admin", "org_admin", "school_admin"]}>
        <RecoveredRoutePage
          title="Painel Escolar"
          description="Acompanhamento institucional da escola."
        />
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
                    <Route path="/home-v2" element={<LandingPage />} />
                    <Route path="/ciencia-do-bem-estar" element={<CienciaBemEstarPage />} />
                    <Route path="/demonstracao" element={<DemoSandboxPage />} />
                    <Route path="/demonstracao/:perfil" element={<DemoSandboxPage />} />
                    <Route path="/escolas" element={<EscolasLandingPage />} />
                    <Route path="/mural-gentilezas" element={<MuralGentilezasPage />} />
                    <Route
                      path="/auth"
                      element={
                        <RecoveredRoutePage
                          title="Acesso à Plataforma"
                          description="Você pode experimentar os cursos, o laboratório e a Provinha da Alegria imediatamente no Modo Demonstração aberto."
                          primaryCta={{ label: "Entrar no Modo Demonstração", to: "/demonstracao" }}
                        />
                      }
                    />
                    <Route
                      path="/sociedade-feliz"
                      element={
                        <RecoveredRoutePage
                          title="Sociedade Feliz"
                          description="Programas cívicos e políticas públicas baseadas em ciência do bem-estar."
                        />
                      }
                    />
                    <Route
                      path="/cidade-feliz-studio"
                      element={
                        <RecoveredRoutePage
                          title="Estúdio Cidade Feliz"
                          description="Experiência white-label para municípios e redes públicas."
                        />
                      }
                    />
                    <Route
                      path="/brasilia"
                      element={
                        <RecoveredRoutePage
                          title="Brasília Cidade Feliz"
                          description="Observatório cívico e iniciativas de bem-estar no Distrito Federal."
                        />
                      }
                    />
                    <Route
                      path="/estudio-educador-ia"
                      element={
                        <RecoveredRoutePage
                          title="Estúdio Criativo IA do Educador"
                          description="Recursos de apoio pedagógico para docentes da rede."
                        />
                      }
                    />
                    <Route
                      path="/proposito-metodologico"
                      element={
                        <RecoveredRoutePage
                          title="Propósito Metodológico"
                          description="Base científica e pedagógica do Instituto Felicidade Para Todos."
                          primaryCta={{ label: "Conhecer Ciência do Bem-Estar", to: "/ciencia-do-bem-estar" }}
                        />
                      }
                    />
                    <Route
                      path="/proposito"
                      element={
                        <RecoveredRoutePage
                          title="Propósito Metodológico"
                          description="Base científica e pedagógica do Instituto Felicidade Para Todos."
                          primaryCta={{ label: "Conhecer Ciência do Bem-Estar", to: "/ciencia-do-bem-estar" }}
                        />
                      }
                    />
                    <Route
                      path="/familia"
                      element={
                        <RecoveredRoutePage
                          title="Ponte Família–Escola"
                          description="Práticas e acompanhamento familiar de bem-estar socioemocional."
                        />
                      }
                    />
                    <Route
                      path="/familia/convite"
                      element={
                        <RecoveredRoutePage
                          title="Convite Família–Escola"
                          description="Práticas e acompanhamento familiar de bem-estar socioemocional."
                        />
                      }
                    />
                    <Route
                      path="/governanca-matriz"
                      element={
                        <RecoveredRoutePage
                          title="Governança e Matriz de Conhecimento"
                          description="Rastreabilidade científica e governança da base de conhecimento."
                        />
                      }
                    />
                    <Route
                      path="/matriz-inteligencia"
                      element={
                        <RecoveredRoutePage
                          title="Matriz de Inteligência"
                          description="Rastreabilidade científica e governança da base de conhecimento."
                        />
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
                    {/* Área Unificada: Curso Ciência da Felicidade (7 Eixos) */}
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
                    {/* Área Reservada 03: NR-1 da Felicidade */}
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
