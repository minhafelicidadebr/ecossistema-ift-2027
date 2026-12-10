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
  Sparkles,
  Users,
} from "lucide-react";
import {
  CVV_SUPPORT_NOTICE,
  INTERSECTION_FLIP_CARDS,
  type CrisisAudienceTab,
  type IntersectionFlipCard,
  type ScienceModalKind,
} from "@/lib/wellbeing-science/crisisAndPurposeData";
import HappinessFlipCard from "@/components/wellbeing-science/HappinessFlipCard";
import ScienceInsightsModal from "@/components/wellbeing-science/ScienceInsightsModal";
import CinemaMotionReelV2 from "@/components/wellbeing-science/CinemaMotionReelV2";

interface EscolasCrisisScienceSectionProps {
  onOpenPilotModal: () => void;
}

/**
 * Adapta as cartas interativas para o contexto escolar 360°:
 * - Preserva 100% os dados oficiais (IBGE, Oxford, CNTE, Fiocruz, DIEESE, Apeoesp);
 * - Destaca o Curso de Ciência do Bem-Estar (estudantes), o Curso de Ciência da Felicidade
 *   (7 Eixos para professores/equipe) e a Base Científica NR-1 (+3.000 artigos em drivers de
 *   bem-estar no trabalho), eliminando jargões técnicos como "Playbook".
 */
const ESCOLAS_FLIP_CARDS: readonly IntersectionFlipCard[] = INTERSECTION_FLIP_CARDS.map((card) => {
  if (card.id === "ado-redes") {
    return {
      ...card,
      ecosystemAction: "Jornada Estudantil (5 Módulos) + Rodas na Escola",
      collectiveCue: "Vamos transformar o clima da escola",
    };
  }
  if (card.id === "prof-estrutural") {
    return {
      ...card,
      scienceTurn:
        "Unindo o Curso Ciência da Felicidade (7 Eixos) e nossa base científica de mais de 3.000 artigos em drivers de bem-estar no trabalho, a gestão fortalece todo o clima psicossocial.",
      ecosystemAction: "Curso 7 Eixos Docentes + Base Científica NR-1 (3.000+ artigos)",
      collectiveCue: "Vamos cuidar de quem ensina",
    };
  }
  if (card.id === "prof-burnout") {
    return {
      ...card,
      scienceTurn:
        "Indicadores éticos (FIB-T, COPSOQ II e PERMA+V) com anonimato k ≥ 5 e mais de 3.000 estudos em drivers de bem-estar antecipam riscos psicossociais da NR-1 antes do esgotamento.",
      ecosystemAction: "Base Científica NR-1 (Drivers) + Painel Agregado k ≥ 5",
      collectiveCue: "Prevenção real & conformidade NR-1",
    };
  }
  return card;
});

export default function EscolasCrisisScienceSection({
  onOpenPilotModal,
}: EscolasCrisisScienceSectionProps) {
  const cardsStageRef = useRef<HTMLDivElement | null>(null);
  const cardsInView = useInView(cardsStageRef, { once: true, margin: "-80px" });

  const [audience, setAudience] = useState<CrisisAudienceTab>("adolescentes");
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [hasInteractedWithCard, setHasInteractedWithCard] = useState(false);
  const [openModal, setOpenModal] = useState<ScienceModalKind | null>(null);

  const visibleCards = ESCOLAS_FLIP_CARDS.filter((card) => card.audience === audience);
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
      id="crise-escolar"
      aria-labelledby="crise-escolar-heading"
      className="py-20 lg:py-24 bg-gradient-to-b from-[#FFFDF9] via-[#FAF6EE] to-[#F5F1E8] dark:bg-[#131926] border-y border-[#E8E2D5] dark:border-[#242D3F]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Editorial Narrative + Bespoke Schools Cinema Motion-Reel v2.0 */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6E75] dark:text-[#2DD4BF]">
              Crise Real · Virada Científica &amp; Gamificada · Alunos, Professores &amp; NR-1
            </p>
            <h2
              id="crise-escolar-heading"
              className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#162033] dark:text-white leading-[1.06]"
            >
              Os dados doem na escola. Mas o cérebro aprende — e{" "}
              <span className="text-[#0B6E75] dark:text-[#2DD4BF]">
                40% da felicidade é treinável.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#4A5568] dark:text-slate-300 leading-relaxed">
              Você vê os sinais todos os dias nos corredores, nas salas de aula e na sala dos
              professores. Em vez de responder com ações pontuais que não se sustentam,{" "}
              <strong className="text-[#162033] dark:text-white">
                sua escola pode unir a jornada gamificada de Ciência do Bem-Estar para jovens, o
                Curso Completo de Ciência da Felicidade (7 Eixos) para professores
              </strong>{" "}
              e uma{" "}
              <strong className="text-[#162033] dark:text-white">
                base científica com mais de 3.000 artigos divididos em drivers de bem-estar no
                trabalho
              </strong>{" "}
              para atender a NR-1 com leveza e evidência.
            </p>

            {/* Clean Trust Signals (Unboxed) */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#4A5568] dark:text-slate-300 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF]"
                  aria-hidden="true"
                />
                Privacidade por Design (k ≥ 5)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="w-4 h-4 text-[#D71765] dark:text-[#F472B6]"
                  aria-hidden="true"
                />
                Sem Placar Individual
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="w-4 h-4 text-[#4EAD2B] dark:text-[#4ADE80]"
                  aria-hidden="true"
                />
                Base NR-1 (+3.000 Artigos)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="w-4 h-4 text-[#8A5A00] dark:text-[#FFBD0C]"
                  aria-hidden="true"
                />
                Evidências Auditáveis &amp; ODS
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <CinemaMotionReelV2
              deckId="escolas-crise-virada"
              onPrimaryAction={onOpenPilotModal}
            />
          </div>
        </div>

        {/* Interactive Stage: Luminous Happiness Flip Cards (Adolescentes + Professores) */}
        <div
          ref={cardsStageRef}
          className="rounded-[28px] p-[1.5px] shadow-[0_20px_50px_-24px_rgba(11,110,117,0.18)]"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,194,203,0.45) 0%, rgba(78,173,43,0.35) 30%, rgba(255,189,12,0.45) 60%, rgba(215,23,101,0.4) 100%)",
          }}
        >
          <div className="rounded-[26.5px] bg-white dark:bg-[#171F30] p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#EFEAE0] dark:border-[#242D3F]">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#D71765] dark:text-[#F472B6] mb-1.5">
                  <Hand className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    Cartas Interativas · Clique em qualquer carta para revelar a frequência positiva
                  </span>
                </p>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#162033] dark:text-white">
                  Você sabia que existe esse dado na escola? Vire a carta e veja como viramos
                  juntos.
                </h3>
              </div>

              {/* Clean Audience Switch + Quick Reveal */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <div
                  role="tablist"
                  aria-label="Escolher perspectiva da comunidade escolar"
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
                    Professores &amp; NR-1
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

            {/* High-Conversion Scarcity Banner -> Opens 5 Pilot Schools Pop-out Modal */}
            <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#FFFDF7] via-[#FFF6E5] to-[#EFFCFC] dark:from-[#111726] dark:via-[#141D2F] dark:to-[#0F242B] border border-[#E6DAC2] dark:border-[#242D3F] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5 max-w-2xl">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0B6E75] to-[#0E8A93] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#0B6E75] dark:text-[#2DD4BF]">
                    Seleção Institucional 2027 · 5 Escolas Piloto
                  </p>
                  <p className="text-sm font-bold text-[#162033] dark:text-white leading-snug">
                    {flippedCountInTab === visibleCards.length
                      ? "Frequência positiva completa! Que tal ser uma das 5 escolas selecionadas para o Ecossistema Completo?"
                      : `Vamos virar juntos (${flippedCountInTab}/${visibleCards.length} viradas reveladas): estamos selecionando 5 escolas para viver o Ecossistema Completo Felicidade para Todos Educacional.`}
                  </p>
                  {/* Clean visual progress meter */}
                  <div className="h-1.5 w-full max-w-xs rounded-full bg-[#E6DFD2] dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(10, (flippedCountInTab / visibleCards.length) * 100)}%`,
                        background:
                          "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 40%, #FFBD0C 75%, #D71765 100%)",
                      }}
                    />
                  </div>
                  <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    Inclui jornada jovem, Curso 7 Eixos para docentes, base científica NR-1 (+3.000
                    artigos em drivers de bem-estar),{" "}
                    <strong>mentorias e palestras do Instituto</strong>.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={onOpenPilotModal}
                  className="min-h-[44px] px-5 rounded-xl bg-[#0B6E75] hover:bg-[#08585E] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4 text-[#FFBD0C]" aria-hidden="true" />
                  <span>Ver convite das 5 Escolas Piloto</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <a
                  href="#ecossistema"
                  className="min-h-[44px] px-4 rounded-xl border border-[#162033]/25 dark:border-white/25 text-xs font-bold text-[#162033] dark:text-white hover:bg-white dark:hover:bg-slate-800 inline-flex items-center justify-center transition-colors whitespace-nowrap"
                >
                  Explorar Ecossistema 360°
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Instructional Graphic Modal Triggers */}
        <div className="grid md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => setOpenModal("crise")}
            className="group text-left rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] hover:border-[#D71765] p-5 transition-all cursor-pointer flex flex-col justify-between gap-4 shadow-xs"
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
            className="group text-left rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] hover:border-[#0B6E75] p-5 transition-all cursor-pointer flex flex-col justify-between gap-4 shadow-xs"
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
                como FIB + PERMA+V + VIA + COPSOQ II atuam juntos na escola.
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
            className="group text-left rounded-2xl bg-white dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] hover:border-[#8A5A00] p-5 transition-all cursor-pointer flex flex-col justify-between gap-4 shadow-xs"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#FFFBEB] dark:bg-amber-500/20 text-[#8A5A00] dark:text-[#FFBD0C] flex items-center justify-center mb-3">
                <Briefcase className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-base text-[#162033] dark:text-white">
                Benefícios Institucionais &amp; NR-1
              </h3>
              <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-1.5 leading-relaxed">
                +23% lucratividade, +18% produtividade, -78% absenteísmo e -63% incidentes de
                segurança em equipes muito engajadas (Gallup, Q12 2024) — conectados à gestão de
                riscos psicossociais.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8A5A00] dark:text-[#FFBD0C] group-hover:translate-x-0.5 transition-transform">
              <span>Abrir painel de impacto</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* Dedicated Manifesto Link + Compassionate CVV Notice */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
          <div className="flex items-start gap-2.5 text-xs text-[#4A5568] dark:text-slate-400">
            <PhoneCall
              className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{CVV_SUPPORT_NOTICE.text}</span>
          </div>

          <Link
            to="/proposito-metodologico"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#162033] dark:text-white hover:text-[#0B6E75] dark:hover:text-[#2DD4BF] transition-colors shrink-0"
          >
            <BookOpen
              className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF]"
              aria-hidden="true"
            />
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
