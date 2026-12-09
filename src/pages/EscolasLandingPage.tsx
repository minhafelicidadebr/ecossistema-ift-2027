import { useCallback, useRef, useState } from "react";
import EcosystemMegaNavbar from "@/components/navigation/EcosystemMegaNavbar";
import EscolasCrisisScienceSection from "@/components/escolas/EscolasCrisisScienceSection";
import Ecosystem360Section from "@/components/escolas/Ecosystem360Section";
import ScientificEvidenceSection from "@/components/escolas/ScientificEvidenceSection";
import PilotPlansAndScopeSection from "@/components/escolas/PilotPlansAndScopeSection";
import PilotSelectionModal from "@/components/escolas/PilotSelectionModal";
import LeadCaptureForm from "@/components/landing/LeadCaptureForm";
import Footer from "@/components/Footer";
import type { PilotPlanId } from "@/lib/escolas/escolasEvidenceData";

export default function EscolasLandingPage() {
  const [pilotModalOpen, setPilotModalOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<PilotPlanId>("ecossistema_360");
  const leadRef = useRef<HTMLDivElement | null>(null);

  const scrollToLead = useCallback(() => {
    setPilotModalOpen(false);
    leadRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <EcosystemMegaNavbar />
      <main className="flex-1 pt-16">
        <EscolasCrisisScienceSection onOpenPilotModal={() => setPilotModalOpen(true)} />
        <Ecosystem360Section onApplyPilot={() => setPilotModalOpen(true)} />
        <ScientificEvidenceSection />
        <PilotPlansAndScopeSection
          selectedPlanId={selectedPlanId}
          onSelectPlanAndScroll={(planId) => {
            setSelectedPlanId(planId);
            scrollToLead();
          }}
        />
        <section ref={leadRef} className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
          <LeadCaptureForm />
        </section>
      </main>
      <PilotSelectionModal
        open={pilotModalOpen}
        onClose={() => setPilotModalOpen(false)}
        onApplyForPilot={scrollToLead}
      />
      <Footer />
    </div>
  );
}
