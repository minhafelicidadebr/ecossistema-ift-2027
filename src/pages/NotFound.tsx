import { Link } from "react-router-dom";
import EcosystemMegaNavbar from "@/components/navigation/EcosystemMegaNavbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <EcosystemMegaNavbar />
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">
          404
        </p>
        <h1 className="text-3xl sm:text-4xl font-display font-bold mb-4">
          Página não encontrada
        </h1>
        <p className="text-muted-foreground max-w-md mb-8">
          O endereço acessado não está disponível. Você pode voltar para a página inicial ou
          explorar as trilhas abertas da plataforma.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link to="/">Voltar ao início</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/ciencia-da-felicidade">Curso 7 Eixos</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/demonstracao">Modo Demonstração</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
