import EcosystemMegaNavbar from "@/components/navigation/EcosystemMegaNavbar";
import HeroAlegriaLive from "@/components/landing/HeroAlegriaLive";
import CrisisScienceIntersectionSection from "@/components/wellbeing-science/CrisisScienceIntersectionSection";
import CourseStructure from "@/components/landing/CourseStructure";
import InteractiveToolsShowcase from "@/components/landing/InteractiveToolsShowcase";
import PricingSection from "@/components/landing/PricingSection";
import FAQSection from "@/components/landing/FAQSection";
import Footer from "@/components/Footer";

export default function CienciaBemEstarPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <EcosystemMegaNavbar />
      <main className="flex-1 pt-16">
        <HeroAlegriaLive />
        <CrisisScienceIntersectionSection />
        <CourseStructure />
        <InteractiveToolsShowcase />
        <PricingSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
