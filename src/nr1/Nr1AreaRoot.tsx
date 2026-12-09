import EcosystemMegaNavbar from "@/components/navigation/EcosystemMegaNavbar";
import Nr1CorporateShowcase from "@/components/unified-home/Nr1CorporateShowcase";
import Footer from "@/components/Footer";

export default function Nr1AreaRoot() {
  return (
    <div className="nr1-area min-h-screen bg-background text-foreground flex flex-col">
      <EcosystemMegaNavbar />
      <main className="flex-1 pt-16">
        <Nr1CorporateShowcase />
      </main>
      <Footer />
    </div>
  );
}
