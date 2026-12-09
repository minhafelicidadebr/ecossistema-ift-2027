import EcosystemMegaNavbar from "@/components/navigation/EcosystemMegaNavbar";
import { ClassKudosMuralPanel } from "@/components/kudos/ClassKudosMuralPanel";
import Footer from "@/components/Footer";

export default function MuralGentilezasPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <EcosystemMegaNavbar />
      <main className="flex-1 pt-24 pb-16 max-w-6xl w-full mx-auto px-4 sm:px-6">
        <ClassKudosMuralPanel />
      </main>
      <Footer />
    </div>
  );
}
