import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import EcosystemMegaNavbar from "@/components/navigation/EcosystemMegaNavbar";
import { ProvinhaMethodShowcaseSection } from "@/components/provinha/ProvinhaMethodShowcaseSection";
import { ProvinhaModalRunner } from "@/components/provinha/ProvinhaModalRunner";
import Footer from "@/components/Footer";
import {
  getAllProvinhaExams,
  getProvinhaExam,
  type ProvinhaTrack,
} from "@/lib/provinha-da-alegria/provinhaCatalog";

export default function ProvinhaAlegriaPage() {
  const { track, moduleId } = useParams<{ track?: string; moduleId?: string }>();
  const allExams = useMemo(() => getAllProvinhaExams(), []);
  const initialExam = useMemo(() => {
    if (track && moduleId) {
      const found = getProvinhaExam(track as ProvinhaTrack, moduleId);
      if (found) return found;
    }
    return allExams[0] ?? null;
  }, [allExams, track, moduleId]);

  const [activeExamId, setActiveExamId] = useState<string>(initialExam?.id ?? "");
  const activeExam = useMemo(
    () => allExams.find((e) => e.id === activeExamId) ?? initialExam,
    [allExams, activeExamId, initialExam],
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <EcosystemMegaNavbar />
      <main className="flex-1 pt-20 pb-16">
        <ProvinhaMethodShowcaseSection />
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6">
          <div className="flex flex-wrap gap-2">
            {allExams.slice(0, 8).map((exam) => (
              <button
                key={exam.id}
                type="button"
                onClick={() => setActiveExamId(exam.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  activeExam?.id === exam.id
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-foreground border-border hover:bg-muted"
                }`}
              >
                {exam.shortTitle}
              </button>
            ))}
          </div>
          {activeExam && (
            <ProvinhaModalRunner exam={activeExam} open={true} mode="page" />
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
