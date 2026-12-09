import { useCallback, useRef, useState } from "react";
import EcosystemMegaNavbar from "@/components/navigation/EcosystemMegaNavbar";
import HeroSolarShowcase from "@/components/warm-prism-home/HeroSolarShowcase";
import WarmDualKineticTicker from "@/components/warm-prism-home/WarmDualKineticTicker";
import FrequencyShiftCarouselSection from "@/components/warm-prism-home/FrequencyShiftCarouselSection";
import HeroCinemaVideoBand from "@/components/warm-prism-home/HeroCinemaVideoBand";
import SraAlegriaStudioPanel from "@/components/warm-prism-home/SraAlegriaStudioPanel";
import FTLabSection from "@/components/warm-prism-home/FTLabSection";
import ProjectsShowcaseSection from "@/components/warm-prism-home/ProjectsShowcaseSection";
import FtRewardsProtocolSection from "@/components/warm-prism-home/FtRewardsProtocolSection";
import PermaExpressPreview from "@/components/unified-home/PermaExpressPreview";
import SubtleInstituteServices from "@/components/warm-prism-home/SubtleInstituteServices";
import PartnersLogoMarquee from "@/components/warm-prism-home/PartnersLogoMarquee";
import Footer from "@/components/Footer";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import type { AudienceId } from "@/lib/warm-prism-home/knowledgeTreeEngine";

export default function LandingPage() {
  const [selectedAudience, setSelectedAudience] = useState<AudienceId | null>(null);
  const profilesSectionRef = useRef<HTMLDivElement | null>(null);

  const handleSelectAudience = useCallback((audienceId: AudienceId) => {
    setSelectedAudience(audienceId);
    window.setTimeout(() => {
      profilesSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }, []);

  const handleScrollToProfiles = useCallback(() => {
    profilesSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <EcosystemMegaNavbar />
      <main className="flex-1">
        <HeroSolarShowcase onSelectAudience={handleSelectAudience} />
        <WarmDualKineticTicker />
        <FrequencyShiftCarouselSection onSelectAudience={handleSelectAudience} />
        <div ref={profilesSectionRef}>
          {selectedAudience && (
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
              <SraAlegriaStudioPanel
                audienceId={selectedAudience}
                onClose={() => setSelectedAudience(null)}
              />
            </div>
          )}
        </div>
        <HeroCinemaVideoBand
          onScrollToProfiles={handleScrollToProfiles}
          onSelectAudience={handleSelectAudience}
        />
        <FTLabSection />
        <ProjectsShowcaseSection />
        <FtRewardsProtocolSection />
        <PermaExpressPreview
          onOpenConcierge={() =>
            openGlobalAlegriaChat({
              prompt: "Quero entender meu resultado do Teste PERMA+V e descobrir qual trilha começar.",
            })
          }
        />
        <SubtleInstituteServices />
        <PartnersLogoMarquee />
      </main>
      <Footer />
    </div>
  );
}
