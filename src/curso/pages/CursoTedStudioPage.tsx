import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Film,
  FlaskConical,
  Play,
  Sparkles,
} from "lucide-react";
import tedHeroStageImg from "@/assets/images/ted_studio_hero_stage_1796437284763.jpg";
import TedPermaCinemaStudio from "@/components/youth-academy/TedPermaCinemaStudio";
import { TedOverviewStepsCard } from "@/curso/components/TedGuidedJourneyRail";
import FptDiplomaModal from "@/curso/components/FptDiplomaModal";
import {
  FPT_DIPLOMA_EVENT,
  loadEarnedDiplomas,
  type EarnedDiploma,
} from "@/curso/lib/diplomaStorage";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";
import { useAuth } from "@/curso/hooks/useAuth";
import { touchCursoActivity } from "@/curso/lib/cursoStorage";
import { TED_PERMA_CATALOG } from "@/data/tedPermaCatalog";
import { axes } from "@/curso/data/courseData";
import { CURATED_TED_CATALOG } from "@/lib/knowledge";
import type { PermaDimension } from "@/lib/perma-assessment";

const VALID_PILLARS: readonly PermaDimension[] = ["P", "E", "R", "M", "A", "V"];

const FORMATION_SHORT_LABELS: Record<number, string> = {
  1: "Introdutória",
  2: "Sustentabilidade",
  3: "Economia & FIB",
  4: "Educação",
  5: "Direito Humano",
  6: "Trabalho",
  7: "Relatório 2025",
};

export default function CursoTedStudioPage() {
  const [searchParams] = useSearchParams();
  const initialTalkId = searchParams.get("talk");
  const rawFrom = searchParams.get("from");
  const safeBackHref =
    rawFrom && rawFrom.startsWith("/ciencia-da-felicidade") ? rawFrom : "/ciencia-da-felicidade";
  const backLabel = rawFrom?.includes("/aprender")
    ? "Voltar ao Módulo da Formação"
    : "Voltar às 7 Formações";

  const rawPillar = (searchParams.get("pillar") || "").toUpperCase() as PermaDimension;
  const initialPillarFilter: PermaDimension | "ALL" = VALID_PILLARS.includes(rawPillar)
    ? rawPillar
    : "ALL";

  const { state, completeTedTalk } = useYouthAcademy();
  const { user, profile } = useAuth();
  const activeUserId = user?.id || "guest";

  const [earnedDiplomas, setEarnedDiplomas] = useState<EarnedDiploma[]>(() =>
    loadEarnedDiplomas(),
  );
  const [previewDiploma, setPreviewDiploma] = useState<EarnedDiploma | null>(null);
  const [showIntroSpotlight, setShowIntroSpotlight] = useState(false);

  useEffect(() => {
    const sync = () => setEarnedDiplomas(loadEarnedDiplomas());
    window.addEventListener(FPT_DIPLOMA_EVENT, sync);
    return () => window.removeEventListener(FPT_DIPLOMA_EVENT, sync);
  }, []);

  const formationTedCounts = useMemo(
    () =>
      axes.map((ax) => ({
        axisNumber: ax.number,
        shortTitle:
          FORMATION_SHORT_LABELS[ax.number] ?? ax.title.split(" ").slice(0, 2).join(" "),
        count: CURATED_TED_CATALOG.filter((t) => t.axisNumbers.includes(ax.number)).length,
      })),
    [],
  );

  const handleCompleteTalk = (talkId: string, moduleId: string, xp: number) => {
    completeTedTalk(talkId, moduleId, xp);
    touchCursoActivity(activeUserId, `curso_ted_${talkId}`, Math.max(25, xp));
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0F1420] text-[#162033] dark:text-white pb-20">
      {/* Hollywood-Lit Cinematic TED Studio Hero Banner */}
      <header className="relative bg-[#0B1420] text-white overflow-hidden border-b border-[#E6DFD0]/15">
        <div className="absolute inset-0">
          <img
            src={tedHeroStageImg}
            alt="Palco luminoso do Estúdio de Palestras TED em Ciência da Felicidade"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[76%_24%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(96deg, rgba(11,20,32,0.96) 0%, rgba(11,20,32,0.88) 44%, rgba(11,20,32,0.46) 70%, rgba(11,20,32,0.18) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1420] via-transparent to-[#0B1420]/30 lg:hidden"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to={safeBackHref}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-xs font-semibold text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              {backLabel}
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/ciencia-da-felicidade/artigos"
                className="min-h-[36px] px-3 rounded-xl bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <FlaskConical className="w-3.5 h-3.5 text-[#00C2CB]" aria-hidden="true" />
                8 Artigos Interativos
              </Link>
              <Link
                to="/ciencia-da-felicidade/lab"
                className="min-h-[36px] px-3 rounded-xl bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FFBD0C]" aria-hidden="true" />
                Lab PERMA+V
              </Link>
              {earnedDiplomas.length > 0 && (
                <button
                  type="button"
                  onClick={() => setPreviewDiploma(earnedDiplomas[0])}
                  className="min-h-[36px] px-3 rounded-xl bg-[#FFBD0C] hover:bg-[#FEA917] text-[#111827] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  Meus Diplomas ({earnedDiplomas.length})
                </button>
              )}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-7 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FFBD0C] inline-flex items-center gap-2">
                <Film className="w-3.5 h-3.5" aria-hidden="true" />
                Estúdio TED · {TED_PERMA_CATALOG.length} Palestras Legendadas em PT-BR
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                Assista a grandes ideias, pratique em 4 passos e receba seu Diploma do Bem-Estar.
              </h1>
              <p className="font-ui text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
                Cada palestra reúne vídeo oficial com legenda em português, 3 cartões de revisão,
                desafio rápido de 3 perguntas e{" "}
                <strong className="text-white font-semibold">
                  Diploma do Bem-Estar imprimível em PDF
                </strong>{" "}
                com reconhecimento de <strong className="text-[#FFBD0C]">+25 FTs</strong>.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("ted-cinema-player");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="min-h-[46px] px-5 rounded-xl bg-[#FFBD0C] hover:bg-[#FEA917] text-[#111827] text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>Começar TED em Destaque</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowIntroSpotlight((v) => !v)}
                  className="min-h-[46px] px-4 rounded-xl bg-white/12 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Award className="w-4 h-4 text-[#00C2CB]" aria-hidden="true" />
                  <span>{showIntroSpotlight ? "Ocultar prévia do Diploma" : "Ver modelo do Diploma"}</span>
                </button>
              </div>
            </div>

            {/* Clean Progress Card */}
            <div className="lg:col-span-4 rounded-2xl border border-white/15 bg-[#0B1420]/75 backdrop-blur-md p-5 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="uppercase tracking-[0.14em] text-white/70">Sua Jornada TED</span>
                <span className="text-[#00C2CB] font-semibold">
                  {earnedDiplomas.length} diplomas
                </span>
              </div>
              <p className="font-mono text-2xl font-bold tabular-nums text-[#FFBD0C]">
                {state.completedTedTalkIds.length} / {TED_PERMA_CATALOG.length}{" "}
                <span className="text-xs font-normal text-white/75">palestras concluídas</span>
              </p>
              <p className="text-xs text-white/80 leading-relaxed">
                Cada TED concluído soma <strong>+25 FTs</strong> e libera seu Diploma do Bem-Estar
                em alta resolução.
              </p>
            </div>
          </div>

          {/* 7 Formações Cross-Reference Strip */}
          <div className="pt-3 border-t border-white/15 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/65 mr-1">
              Conectado às 7 Formações:
            </span>
            {formationTedCounts.map((item) => (
              <Link
                key={item.axisNumber}
                to={`/ciencia-da-felicidade/eixo-${item.axisNumber}/aprender`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/18 border border-white/10 text-[11px] font-medium text-white/90 hover:text-white transition-colors"
              >
                <span className="font-mono text-[#FFBD0C]">F0{item.axisNumber}</span>
                <span className="truncate max-w-[115px]">{item.shortTitle}</span>
                <span className="font-mono text-[10px] text-white/60 tabular-nums">
                  ({item.count})
                </span>
                <ArrowRight className="w-3 h-3 opacity-60" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>

        {/* Signature 5-Petal Bottom Seam */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full"
          style={{
            background:
              "linear-gradient(90deg, #FEA917 0%, #00C2CB 25%, #D71765 50%, #4EAD2B 75%, #FFBD0C 100%)",
          }}
        />
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* 4-Step Alinharte-Inspired Overview Medallion Rail */}
        <TedOverviewStepsCard diplomasCount={earnedDiplomas.length} />

        {/* Full 45-TED Interactive Studio with 4-Step Loop & Diploma PDF Generator */}
        <TedPermaCinemaStudio
          initialPillarFilter={initialPillarFilter}
          initialTalkId={initialTalkId}
          completedTalkIds={state.completedTedTalkIds}
          onCompleteTalk={handleCompleteTalk}
        />
      </main>

      {/* Preview or Re-open Earned Diploma Modal */}
      <FptDiplomaModal
        open={Boolean(previewDiploma) || showIntroSpotlight}
        onClose={() => {
          setPreviewDiploma(null);
          setShowIntroSpotlight(false);
        }}
        themeTitle={
          previewDiploma?.themeTitle || "O que faz uma boa vida? Lições do estudo mais longo sobre felicidade"
        }
        speaker={previewDiploma?.speaker || "Robert Waldinger · Harvard"}
        sourceId={previewDiploma?.sourceId || "ted_preview_demo"}
        sourceType="ted"
        ftsEarned={previewDiploma?.ftsEarned || 25}
        defaultRecipientName={previewDiploma?.recipientName || profile?.full_name || ""}
        initialEdition={previewDiploma?.edition || "padrao"}
        issuedAtIso={previewDiploma?.issuedAtIso}
      />
    </div>
  );
}
