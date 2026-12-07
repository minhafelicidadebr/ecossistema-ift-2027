import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award, CheckCircle2, Gift, Sparkles } from "lucide-react";
import { getProvinhaExam } from "@/lib/provinha-da-alegria/provinhaCatalog";
import {
  formatGradePtBr,
  type ProvinhaTrack,
} from "@/lib/provinha-da-alegria/provinhaEngine";
import {
  getProvinhaRecord,
  subscribeProvinhaUpdates,
  type ProvinhaStoreState,
} from "@/lib/provinha-da-alegria/provinhaStorage";
import {
  ProvinhaModalRunner,
  type ProvinhaInitialView,
} from "./ProvinhaModalRunner";
import { openProvinhaNovidadePopout } from "@/lib/provinha-da-alegria/provinhaAlegria2Engine";

export interface ProvinhaLaunchBannerProps {
  track: ProvinhaTrack;
  moduleId: string;
  compact?: boolean;
}

export function ProvinhaLaunchBanner({
  track,
  moduleId,
  compact = false,
}: ProvinhaLaunchBannerProps) {
  const exam = getProvinhaExam(track, moduleId);
  const [modalOpen, setModalOpen] = useState(false);
  const [initialView, setInitialView] = useState<ProvinhaInitialView>("intro");
  const [record, setRecord] = useState(() => getProvinhaRecord(track, moduleId));

  useEffect(() => {
    setRecord(getProvinhaRecord(track, moduleId));
    return subscribeProvinhaUpdates(() => {
      setRecord(getProvinhaRecord(track, moduleId));
    });
  }, [track, moduleId]);

  if (!exam) return null;

  const passed = Boolean(record?.passed);
  const openWithView = (view: ProvinhaInitialView) => {
    setInitialView(view);
    setModalOpen(true);
  };

  // Void unused type import safeguard
  const _typeCheck: ProvinhaStoreState | null = null;
  void _typeCheck;

  return (
    <>
      <section
        aria-label={`Provinha da Alegria — ${exam.moduleTitle}`}
        className="rounded-2xl border border-border bg-card overflow-hidden shadow-xs"
      >
        {/* Assinatura Solar Prism institucional */}
        <div
          className="h-1 w-full"
          style={{
            background:
              "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)",
          }}
          aria-hidden="true"
        />

        <div
          className={
            compact
              ? "p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              : "p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
          }
        >
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              className={`h-11 w-11 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${
                passed
                  ? "bg-[#0F766E]/10 border-[#0F766E]/35 text-[#0F766E] dark:text-[#2DD4BF]"
                  : "bg-[#D96B16]/10 border-[#D96B16]/35 text-[#D96B16] dark:text-amber-400"
              }`}
              aria-hidden="true"
            >
              {passed ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                <Award className="h-5 w-5" />
              )}
            </div>

            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                  Provinha da Alegria 2.0 · IFT
                </span>
                <span className="font-mono text-[11px] font-semibold tabular-nums text-muted-foreground">
                  {passed && record
                    ? `Aprovado · Nota ${formatGradePtBr(record.bestGradeTen)}/10 · ${record.certificateCode}`
                    : "5 questões · Diplominha Guilloché Ao Vivo + Roleta do Bem-Estar"}
                </span>
              </div>

              <h3 className="font-editorial text-lg sm:text-xl font-semibold text-foreground leading-snug">
                {passed
                  ? "Módulo concluído na Provinha da Alegria!"
                  : "Conclua o módulo, crie seu Diplominha ao vivo e gire a Roleta do Bem-Estar"}
              </h3>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl">
                {passed
                  ? "Baixe seu Diplominha em pergaminho 300 DPI, gire a Roleta do Bem-Estar ou gere poemas ilustrados em PDF para sua família e professores."
                  : "Acerte a partir de 4 de 5 questões rápidas para ver seu Diplominha de prestígio nascer ao vivo e girar a Roleta (Individual, Família, Escola, Professor ou Sociedade)."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openWithView(passed ? "diploma" : "intro")}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D665F] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{passed ? "Ver Diplominha & Roleta" : "Fazer Provinha da Alegria"}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => openProvinhaNovidadePopout("roleta")}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-[#D71765]/35 bg-[#FDF0F5] dark:bg-pink-950/30 hover:bg-[#FCE2EC] text-[#9F1249] dark:text-pink-300 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Gift className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Testar Diplominha &amp; Roleta</span>
            </button>

            <Link
              to="/provinha-da-alegria"
              className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-xl text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
            >
              Central (40 módulos)
            </Link>
          </div>
        </div>
      </section>

      <ProvinhaModalRunner
        exam={exam}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialView={initialView}
      />
    </>
  );
}
