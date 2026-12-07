import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useInView } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Brain,
  Briefcase,
  CheckCircle2,
  Hand,
  PhoneCall,
  Users,
} from "lucide-react";
import {
  CVV_SUPPORT_NOTICE,
  INTERSECTION_FLIP_CARDS,
  type CrisisAudienceTab,
  type ScienceModalKind,
} from "@/lib/wellbeing-science/crisisAndPurposeData";
import HappinessFlipCard from "@/components/wellbeing-science/HappinessFlipCard";
import ScienceInsightsModal from "@/components/wellbeing-science/ScienceInsightsModal";
import WellbeingCinemaReelCard from "@/components/wellbeing-science/WellbeingCinemaReelCard";

export default function CrisisScienceIntersectionSection() {
  const cardsStageRef = useRef<HTMLDivElement | null>(null);
  const cardsInView = useInView(cardsStageRef, { once: true, margin: "-80px" });

  const [audience, setAudience] = useState<CrisisAudienceTab>("adolescentes");
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [hasInteractedWithCard, setHasInteractedWithCard] = useState(false);
  const [openModal, setOpenModal] = useState<ScienceModalKind | null>(null);

  const visibleCards = INTERSECTION_FLIP_CARDS.filter((card) => card.audience === audience);
  const flippedCountInTab = visibleCards.filter((card) => flippedIds[card.id]).length;

  const toggleCard = (id: string) => {
    setHasInteractedWithCard(true);
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAllInTab = () => {
    setHasInteractedWithCard(true);
    setFlippedIds((prev) => {
      const next = { ...prev };
      for (const card of visibleCards) {
        next[card.id] = true;
      }
      return next;
    });
  };

  return (
    <section
      id="crise-e-ciencia"
      aria-labelledby="crise-e-ciencia-heading"
      className="py-20 lg:py-24 bg-[#FAF9F5] dark:bg-[#131926] border-y border-[#E8E2D5] dark:border-[#242D3F]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Editorial Hero Banner: Optimism + Collective Energy */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6E75] dark:text-[#2DD4BF]">
              Crise Real · Virada Científica &amp; Gamificada · Vamos Juntos
            </p>
            <h2
              id="crise-e-ciencia-heading"
              className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#162033] dark:text-white leading-[1.06]"
            >
              Os dados doem. Mas o cérebro aprende — e{" "}
              <span className="text-[#0B6E75] dark:text-[#2DD4BF]">
                40% da felicidade é treinável.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#4A5568] dark:text-slate-300 leading-relaxed">
              Existe uma crise real de saúde mental nas escolas brasileiras afetando adolescentes e
              professores. Em vez de encarar isso com medo ou culpa,{" "}
              <strong className="text-[#162033] dark:text-white">
                vamos enfrentar juntos com ciência, leveza e diversão
              </strong>{" "}
              — inspirados na psicologia positiva por trás do curso mais concorrido da história de
              Yale, em temporadas coletivas sem placar individual punitivo.
            </p>

            {/* Clean Trust Signals (Unboxed) */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#4A5568] dark:text-slate-300 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                Privacidade por Design (k ≥ 5)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#D71765] dark:text-[#F472B6]" aria-hidden="true" />
                Sem Placar Individual
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#8A5A00] dark:text-[#FFBD0C]" aria-hidden="true" />
                Evidências Auditáveis &amp; Impacto ODS
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <WellbeingCinemaReelCard />
          </div>
        </div>

        {/* Interactive Stage: "Você Sabia? -> Frequência Positiva (Happiness Flip Cards)" */}
        <div
          ref={cardsStageRef}
          className="rounded-3xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] p-6 sm:p-8 shadow-sm"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#EFEAE0] dark:border-[#242D3F]">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#D71765] dark:text-[#F472B6] mb-1.5">
                <Hand className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Cartas Interativas · Clique em qualquer carta para revelar a frequência positiva</span>
              </p>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#162033] dark:text-white">
                Você sabia que existe esse dado? Vire a carta e veja como vamos virar juntos.
              </h3>
            </div>

            {/* Clean Audience Switch + Quick Reveal */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div
                role="tablist"
                aria-label="Escolher perspectiva da escola"
                className="inline-flex rounded-xl p-1 bg-[#F3EEE5] dark:bg-[#101624]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={audience === "adolescentes"}
                  onClick={() => setAudience("adolescentes")}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    audience === "adolescentes"
                      ? "bg-[#162033] text-white dark:bg-[#FFBD0C] dark:text-[#162033] shadow-xs"
                      : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033]"
                  }`}
                >
                  Adolescentes
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={audience === "professores"}
                  onClick={() => setAudience("professores")}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    audience === "professores"
                      ? "bg-[#162033] text-white dark:bg-[#FFBD0C] dark:text-[#162033] shadow-xs"
                      : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033]"
                  }`}
                >
                  Professores
                </button>
              </div>

              {flippedCountInTab < visibleCards.length && (
                <button
                  type="button"
                  onClick={revealAllInTab}
                  className="text-xs font-bold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline cursor-pointer"
                >
                  Virar todas ({flippedCountInTab}/{visibleCards.length})
                </button>
              )}
            </div>
          </div>

          {/* 4 Luminous Happiness Flip Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleCards.map((card, index) => (
              <HappinessFlipCard
                key={card.id}
                card={card}
                isFlipped={Boolean(flippedIds[card.id])}
                showAutoPeekHint={index === 0 && cardsInView && !hasInteractedWithCard}
                onToggle={() => toggleCard(card.id)}
              />
            ))}
          </div>

          {/* Collective Curiosity Banner with Live Progress Bar */}
          <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#FFFDF7] via-[#F7F3E8] to-[#EFFCFC] dark:from-[#111726] dark:via-[#141D2F] dark:to-[#0F242B] border border-[#E4DDD0] dark:border-[#242D3F] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 max-w-2xl">
              <div className="w-10 h-10 rounded-xl bg-[#0B6E75] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <p className="text-sm font-bold text-[#162033] dark:text-white">
                  {flippedCountInTab === visibleCards.length
                    ? "Frequência positiva completa! Que tal experimentar o Módulo 1 na prática?"
                    : `Vamos fazer juntos (${flippedCountInTab}/${visibleCards.length} viradas reveladas): curiosidade para conhecer a ciência do curso mais concorrido da história de Yale?`}
                </p>
                {/* Clean visual progress meter */}
                <div className="h-1.5 w-full max-w-xs rounded-full bg-[#E6DFD2] dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(8, (flippedCountInTab / visibleCards.length) * 100)}%`,
                      background:
                        "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 40%, #FFBD0C 75%, #D71765 100%)",
                    }}
                  />
                </div>
                <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  Nossa metodologia floral <strong>Mensurar → Educar → Transformar → Evoluir</strong>{" "}
                  traduz essa ciência em microaprendizagens em português, gamificadas e gratuitas
                  para começar hoje.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                to="/module/mentiras"
                className="min-h-[42px] px-4 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-[#FFBD0C] dark:text-[#162033] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <span>Começar minha transformação — é grátis</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/escolas"
                className="min-h-[42px] px-4 rounded-xl border border-[#162033]/25 dark:border-white/25 text-xs font-bold text-[#162033] dark:text-white hover:bg-white dark:hover:bg-slate-800 inline-flex items-center justify-center transition-colors whitespace-nowrap"
              >
                Programa para Escolas
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Instructional Graphic Modal Triggers + Dedicated Institutional Manifesto Link */}
        <div className="grid md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => setOpenModal("crise")}
            className="group text-left rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] hover:border-[#D71765] p-5 transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#FDF2F7] dark:bg-[#D71765]/20 text-[#D71765] flex items-center justify-center mb-3">
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-base text-[#162033] dark:text-white">
                Saber mais sobre a crise
              </h3>
              <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-1.5 leading-relaxed">
                Abra o dossiê oficial 2024–2026 com dados completos de adolescentes e professores
                (IBGE, Oxford, Fiocruz, CNTE, Apeoesp e DIEESE).
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D71765] group-hover:translate-x-0.5 transition-transform">
              <span>Abrir dados da crise</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setOpenModal("ciencia")}
            className="group text-left rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] hover:border-[#0B6E75] p-5 transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#EFFCFC] dark:bg-[#0B6E75]/20 text-[#0B6E75] dark:text-[#2DD4BF] flex items-center justify-center mb-3">
                <Brain className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-base text-[#162033] dark:text-white">
                Ciência da Felicidade &amp; Boa Intenção
              </h3>
              <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-1.5 leading-relaxed">
                Veja o infográfico dos 40% treináveis (Lyubomirsky, 2008), a Metodologia Floral e
                como FIB + PERMA+V + VIA + COPSOQ II atuam juntos.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B6E75] dark:text-[#2DD4BF] group-hover:translate-x-0.5 transition-transform">
              <span>Abrir dados positivos</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setOpenModal("organizacional")}
            className="group text-left rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] hover:border-[#8A5A00] p-5 transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#FFFBEB] dark:bg-amber-500/20 text-[#8A5A00] dark:text-[#FFBD0C] flex items-center justify-center mb-3">
                <Briefcase className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-base text-[#162033] dark:text-white">
                Benefícios Organizacionais &amp; Econômicos
              </h3>
              <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-1.5 leading-relaxed">
                +300% inovação, +45% adaptabilidade, +21% produtividade, -59% rotatividade e 4x
                menor burnout (síntese Delivering Happiness / Gallup / Achor / Seligman).
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8A5A00] dark:text-[#FFBD0C] group-hover:translate-x-0.5 transition-transform">
              <span>Abrir painel de impacto</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* Dedicated Link Strip to the Institutional Manifesto Page + Compassionate CVV Line */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
          <div className="flex items-start gap-2.5 text-xs text-[#4A5568] dark:text-slate-400">
            <PhoneCall className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{CVV_SUPPORT_NOTICE.text}</span>
          </div>

          <Link
            to="/proposito-metodologico"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#162033] dark:text-white hover:text-[#0B6E75] dark:hover:text-[#2DD4BF] transition-colors shrink-0"
          >
            <BookOpen className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>Ler Manifesto Completo: Propósito, Evidências &amp; Princípios Metodológicos</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* 3-in-1 High-Design Instructional Graphic Modal */}
      <ScienceInsightsModal
        openKind={openModal}
        initialCrisisAudience={audience}
        onChangeKind={(kind) => setOpenModal(kind)}
        onClose={() => setOpenModal(null)}
      />
    </section>
  );
}
