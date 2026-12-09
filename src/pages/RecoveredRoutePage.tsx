import { Link } from "react-router-dom";
import EcosystemMegaNavbar from "@/components/navigation/EcosystemMegaNavbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

interface RecoveredRoutePageProps {
  title: string;
  description: string;
  primaryCta?: { label: string; to: string };
}

export default function RecoveredRoutePage({
  title,
  description,
  primaryCta = { label: "Explorar Curso 7 Eixos", to: "/ciencia-da-felicidade" },
}: RecoveredRoutePageProps) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <EcosystemMegaNavbar />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-28 pb-20">
        <div className="rounded-2xl border border-border bg-card p-8 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Ecossistema Minha Felicidade
            </p>
            <h1 className="text-3xl font-display font-bold">{title}</h1>
            <p className="text-muted-foreground text-base leading-relaxed">{description}</p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild>
              <Link to={primaryCta.to}>{primaryCta.label}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/">Página Inicial</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/demonstracao">Modo Demonstração</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/ciencia-da-felicidade/lab">Laboratório de Práticas</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
