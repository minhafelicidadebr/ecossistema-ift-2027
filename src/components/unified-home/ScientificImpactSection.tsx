import { useEffect, useRef, useState } from "react";
import { BookOpenCheck, Info, ArrowUpRight } from "lucide-react";
import studioJovensImg from "@/assets/images/studio_jovens_familias_1795302729073.jpg";
import studioEscolasImg from "@/assets/images/studio_escolas_docentes_1795302730194.jpg";
import studioEmpresasImg from "@/assets/images/studio_empresas_equipes_1795302730035.jpg";

type AudienceTab = "jovens" | "escolas" | "empresas";

interface ScientificStat {
  id: string;
  target: number;
  prefix?: string;
  suffix: string;
  label: string;
  context: string;
  citation: string;
  tone: "pain" | "science";
}

interface ComparisonMeter {
  dimension: string;
  painLabel: string;
  painPct: number;
  scienceLabel: string;
  sciencePct: number;
  source: string;
}

interface SegmentContent {
  title: string;
  subtitle: string;
  photo: string;
  photoAlt: string;
  photoEyebrow: string;
  photoQuote: string;
  meters: ComparisonMeter[];
}

const CORE_STATS: ScientificStat[] = [
  {
    id: "oms-adolescentes",
    target: 14,
    suffix: "%",
    label: "1 em cada 7 adolescentes convive com transtorno mental",
    context:
      "Cerca de 14% dos jovens de 10 a 19 anos no mundo enfrentam desafios emocionais sem suporte preventivo contínuo.",
    citation: "OMS / WHO — Mental health of adolescents (2021)",
    tone: "pain",
  },
  {
    id: "harvard-85",
    target: 85,
    prefix: "+",
    suffix: " anos",
    label: "Vínculos profundos são o maior preditor de longevidade",
    context:
      "Acompanhamento longitudinal de gerações comprova que qualidade relacional protege saúde física e cognitiva.",
    citation: "Harvard Study of Adult Development (Waldinger & Schulz)",
    tone: "science",
  },
  {
    id: "nature-120",
    target: 120,
    suffix: " min",
    label: "Contato semanal com natureza eleva bem-estar subjetivo",
    context:
      "Estudo populacional com n = 19.806 participantes identificou limiar consistente de benefícios a partir de 2h/semana.",
    citation: "White et al., Scientific Reports / Nature (2019), n = 19.806",
    tone: "science",
  },
  {
    id: "sel-prosocial",
    target: 24,
    prefix: "+",
    suffix: "%",
    label: "Avanço em comportamento pró-social e +15% em matemática",
    context:
      "Intervenções escolares estruturadas de atenção plena e regulação emocional melhoram clima escolar e aprendizagem.",
    citation: "Schonert-Reichl et al., Developmental Psychology (2015)",
    tone: "science",
  },
];

const SEGMENT_DATA: Record<AudienceTab, SegmentContent> = {
  jovens: {
    title: "Da sobrecarga silenciosa à autonomia emocional mensurável",
    subtitle:
      "Jovens e famílias trocam o ciclo de comparação digital por micro-hábitos de 5 minutos fundamentados em Psicologia Positiva e neurociência.",
    photo: studioJovensImg,
    photoAlt:
      "Família e adolescentes brasileiros conversando com alegria ao redor de mesa iluminada por luz solar natural",
    photoEyebrow: "Jovens & Famílias · Neuroplasticidade na Rotina Real",
    photoQuote:
      "Quando a Psicologia Positiva entra em 5 minutos da rotina em casa, a conversa muda e o equilíbrio vira hábito.",
    meters: [
      {
        dimension: "Regulação emocional cotidiana",
        painLabel: "Sobrecarga sem método preventivo",
        painPct: 78,
        scienceLabel: "Proporção 3:1 de emoções positivas e repertório ativo",
        sciencePct: 86,
        source: "Fredrickson (2003) · OMS (2021)",
      },
      {
        dimension: "Conexão, sono e contato restaurador",
        painLabel: "Exaustão de tela e isolamento",
        painPct: 72,
        scienceLabel: "Meta semanal de 120 min de natureza e pausa intencional",
        sciencePct: 84,
        source: "White et al., Scientific Reports (2019)",
      },
    ],
  },
  escolas: {
    title: "De ações isoladas a cultura escolar baseada em evidências",
    subtitle:
      "Escolas combinam formação docente nos 7 Eixos com trilhas lúdicas de Bem-Estar Educacional para estudantes e governança agregada LGPD Art. 14.",
    photo: studioEscolasImg,
    photoAlt:
      "Educadora facilitando roda de conversa acolhedora com adolescentes em sala biofílica iluminada por luz solar",
    photoEyebrow: "Escolas & Docentes · Bem-Estar Educacional na Prática",
    photoQuote:
      "Educação socioemocional contínua fortalece vínculos, melhora o clima da sala e apoia o rendimento acadêmico.",
    meters: [
      {
        dimension: "Clima de sala e desempenho acadêmico",
        painLabel: "Conflitos e fadiga docente sem suporte estruturado",
        painPct: 74,
        scienceLabel: "Programas SEL estruturados (+15% matemática, +24% pró-social)",
        sciencePct: 88,
        source: "Schonert-Reichl et al. (2015)",
      },
      {
        dimension: "Continuidade pedagógica na rotina",
        painLabel: "Palestras pontuais com baixa retenção",
        painPct: 68,
        scienceLabel: "Micro-práticas de 5–10 min + 7 Eixos aplicados ao currículo",
        sciencePct: 90,
        source: "Teoria da Autodeterminação — Ryan & Deci",
      },
    ],
  },
  empresas: {
    title: "Prevenção de esgotamento e segurança psicológica sustentável",
    subtitle:
      "Equipes aplicam a Ciência da Felicidade e a Psicologia Positiva para reduzir fadiga ocupacional reconhecida pela OMS (CID-11) e ampliar foco.",
    photo: studioEmpresasImg,
    photoAlt:
      "Equipe diversa em pausa criativa e colaborativa em estúdio arquitetônico claro com plantas e luz natural",
    photoEyebrow: "Empresas & Equipes · Segurança Psicológica e Foco",
    photoQuote:
      "Times que cultivam vínculos de confiança, pausas conscientes e clareza de propósito sustentam resultados sem burnout.",
    meters: [
      {
        dimension: "Estresse crônico ocupacional (CID-11)",
        painLabel: "Burnout e baixa clareza de propósito",
        painPct: 76,
        scienceLabel: "Rituais de sentido, vínculos e foco em fluxo (Flow)",
        sciencePct: 85,
        source: "OMS CID-11 (2019) · Seligman",
      },
      {
        dimension: "Qualidade dos vínculos na equipe",
        painLabel: "Desconexão em rotinas aceleradas",
        painPct: 70,
        scienceLabel: "Escuta ativa, gratidão estruturada e confiança mútua",
        sciencePct: 89,
        source: "Harvard Study of Adult Development",
      },
    ],
  },
};

const ALL_TABS: { id: AudienceTab; label: string }[] = [
  { id: "jovens", label: "Jovens & Famílias" },
  { id: "escolas", label: "Escolas & Docentes" },
  { id: "empresas", label: "Empresas & Equipes" },
];

function AnimatedCounter({
  target,
  prefix = "",
  suffix,
  active,
}: {
  target: number;
  prefix?: string;
  suffix: string;
  active: boolean;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span className="font-mono tabular-nums font-bold tracking-tight">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export default function ScientificImpactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [segment, setSegment] = useState<AudienceTab>("jovens");
  const [openCitation, setOpenCitation] = useState<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeSegment = SEGMENT_DATA[segment];

  return (
    <section
      id="ciencia"
      ref={sectionRef}
      aria-labelledby="ciencia-heading"
      className="py-20 sm:py-28 bg-white-knowledge-grid border-y border-slate-200/80 dark:border-[#273043]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Editorial Heading */}
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF]">
              Psicologia Positiva & Evidências Publicadas · Dor Real vs. Ciência
            </p>
            <h2
              id="ciencia-heading"
              className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.12] [text-wrap:balance]"
            >
              O cansaço emocional é mensurável. A Ciência da Felicidade também.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-ui text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
              Não oferecemos frases motivacionais. Transformamos décadas de pesquisa em{" "}
              <strong className="text-[#162033] dark:text-white font-semibold">
                Psicologia Positiva e Ciência do Bem-Estar
              </strong>{" "}
              em práticas simples para jovens, famílias, escolas e equipes.
            </p>
          </div>
        </div>

        {/* Kinetic Counter Grid (4 primary scientific anchors) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CORE_STATS.map((stat) => {
            const isPain = stat.tone === "pain";
            const citationExpanded = openCitation === stat.id;
            return (
              <div
                key={stat.id}
                className="relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-wider ${
                        isPain
                          ? "text-[#BE185D] dark:text-[#F472B6]"
                          : "text-[#059669] dark:text-[#34D399]"
                      }`}
                    >
                      {isPain ? "Alerta Global" : "Evidência Positiva"}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenCitation(citationExpanded ? null : stat.id)
                      }
                      aria-expanded={citationExpanded}
                      aria-label={`Ver fonte científica de ${stat.label}`}
                      className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-[#162033] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <Info className="w-4 h-4" />
                    </button>
                  </div>

                  <p
                    className={`text-4xl sm:text-[2.6rem] leading-none ${
                      isPain
                        ? "text-[#BE185D] dark:text-[#F472B6]"
                        : "text-[#0891B2] dark:text-[#22D3EE]"
                    }`}
                  >
                    <AnimatedCounter
                      target={stat.target}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      active={visible}
                    />
                  </p>

                  <h3 className="font-ui text-sm font-semibold text-[#162033] dark:text-slate-100 leading-snug">
                    {stat.label}
                  </h3>
                  <p className="text-xs text-[#4A5568] dark:text-slate-400 leading-relaxed">
                    {stat.context}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EFE7DA] dark:border-slate-800/90">
                  <p className="font-mono text-[11px] text-[#64748B] dark:text-slate-400 flex items-center gap-1.5">
                    <BookOpenCheck className="w-3.5 h-3.5 shrink-0 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <span className={citationExpanded ? "" : "truncate"}>{stat.citation}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Hollywood Studio Photo Anchor + Interactive Pain vs. Flourishing Comparator */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Dynamic Hollywood Studio Photography (switches smoothly per audience tab) */}
          <figure className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2A3347] bg-[#241B15] min-h-[340px] sm:min-h-[420px] flex flex-col justify-end">
            {ALL_TABS.map(({ id }) => {
              const item = SEGMENT_DATA[id];
              const isActive = segment === id;
              return (
                <img
                  key={id}
                  src={item.photo}
                  alt={item.photoAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  aria-hidden={!isActive}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-300 ease-out ${
                    isActive ? "opacity-100 scale-100" : "opacity-0 scale-[1.02] pointer-events-none"
                  }`}
                />
              );
            })}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#1C1612]/90 via-[#1C1612]/35 to-transparent"
              aria-hidden
            />
            <figcaption className="relative p-6 sm:p-7 text-white space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#A7F3D0]">
                {activeSegment.photoEyebrow}
              </p>
              <p className="font-editorial text-xl sm:text-2xl font-medium leading-snug [text-wrap:balance]">
                {activeSegment.photoQuote}
              </p>
              <p className="text-xs text-[#E4DBD0]">
                Clique nas abas ao lado para explorar o cenário e as evidências de cada público.
              </p>
            </figcaption>
          </figure>

          {/* Right: Interactive Segment Comparator */}
          <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              {/* Segmented Control — Vibrant Emerald Active State */}
              <div
                role="tablist"
                aria-label="Selecionar público para comparar dor e evidência"
                className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#F4EFE6] dark:bg-[#121620] border border-[#E4DDD0] dark:border-slate-800"
              >
                {ALL_TABS.map((tab) => {
                  const isSelected = segment === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSegment(tab.id)}
                      className={`min-h-[42px] px-2.5 rounded-lg text-xs font-semibold transition-colors ${
                        isSelected
                          ? "bg-[#0F766E] text-white shadow-sm"
                          : "text-[#4A5568] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                <h3 className="font-editorial text-2xl font-semibold text-[#162033] dark:text-white leading-snug">
                  {activeSegment.title}
                </h3>
                <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  {activeSegment.subtitle}
                </p>
              </div>

              {/* Animated Comparative Visual Bars */}
              <div className="space-y-5 pt-1">
                {activeSegment.meters.map((meter) => (
                  <div key={meter.dimension} className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#162033] dark:text-white">
                        {meter.dimension}
                      </span>
                      <span className="font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                        {meter.source}
                      </span>
                    </div>

                    {/* Pain Bar */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-[#BE185D] dark:text-[#F472B6]">
                        <span>Cenário sem método: {meter.painLabel}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#E11D74] to-[#F43F5E] origin-left transition-transform duration-700 ease-out"
                          style={{
                            transform: `scaleX(${visible ? meter.painPct / 100 : 0})`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Science Bar */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-[#059669] dark:text-[#34D399] font-medium">
                        <span>Intervenção científica: {meter.scienceLabel}</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#059669] via-[#10B981] to-[#06B6D4] origin-left transition-transform duration-700 ease-out"
                          style={{
                            transform: `scaleX(${visible ? meter.sciencePct / 100 : 0})`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#EFE7DA] dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Contraste qualitativo fundamentado na literatura científica internacional publicada.
              </p>
              <a
                href="#diagnostico-perma"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
              >
                Responder à Pesquisa de Bem-Estar Estudantil <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
