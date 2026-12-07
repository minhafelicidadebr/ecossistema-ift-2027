import { useState } from "react";
import { LayoutGrid, Pause, Play, Rows2 } from "lucide-react";

interface PartnerLogoItem {
  id: string;
  name: string;
  sector: string;
  src: string;
  scaleClass?: string;
  tileBgClass?: string;
}

const PARTNERS_ROW_ONE: readonly PartnerLogoItem[] = [
  {
    id: "unesco",
    name: "UNESCO",
    sector: "Organismo Internacional",
    src: "/assets/partners/unesco.png",
    scaleClass: "max-h-[54px] max-w-[138px]",
  },
  {
    id: "unb",
    name: "Universidade de Brasília (UnB)",
    sector: "Academia & Pesquisa",
    src: "/assets/partners/unb.png",
    scaleClass: "max-h-[50px] max-w-[132px]",
  },
  {
    id: "gdf",
    name: "Governo do Distrito Federal (GDF)",
    sector: "Setor Público",
    src: "/assets/partners/gdf.png",
    scaleClass: "max-h-[54px] max-w-[144px]",
  },
  {
    id: "governo-goias",
    name: "Governo de Goiás",
    sector: "Políticas Públicas",
    src: "/assets/partners/governo-goias.png",
    scaleClass: "max-h-[56px] max-w-[146px]",
  },
  {
    id: "selo-ods-educacao",
    name: "Selo ODS Educação",
    sector: "Agenda 2030 · ONU",
    src: "/assets/partners/selo-ods-educacao.png",
    scaleClass: "max-h-[56px] max-w-[152px]",
  },
  {
    id: "sabin",
    name: "Instituto Sabin",
    sector: "Saúde & Impacto Social",
    src: "/assets/partners/sabin.png",
    scaleClass: "max-h-[44px] max-w-[148px]",
  },
  {
    id: "casa-thomas-jefferson",
    name: "Casa Thomas Jefferson",
    sector: "Educação & Cultura",
    src: "/assets/partners/casa-thomas-jefferson.png",
    scaleClass: "max-h-[52px] max-w-[156px]",
  },
  {
    id: "codese-df",
    name: "CODESE/DF",
    sector: "Desenvolvimento Sustentável",
    src: "/assets/partners/codese-df.png",
    scaleClass: "max-h-[64px] max-w-[136px]",
  },
  {
    id: "selo-social",
    name: "Selo Social",
    sector: "Impacto Socioambiental",
    src: "/assets/partners/selo-social.png",
    scaleClass: "max-h-[58px] max-w-[144px]",
  },
  {
    id: "rede-pcf",
    name: "Rede PCF — Pesquisa Científica da Felicidade",
    sector: "Ciência & Pesquisa",
    src: "/assets/partners/rede-pcf.png",
    scaleClass: "max-h-[58px] max-w-[120px]",
  },
  {
    id: "nova-acropole",
    name: "Nova Acrópole Organização Internacional",
    sector: "Filosofia & Cultura",
    src: "/assets/partners/nova-acropole.png",
    scaleClass: "max-h-[56px] max-w-[146px]",
  },
  {
    id: "instituto-gestao-felicidade",
    name: "Instituto Gestão da Felicidade",
    sector: "Bem-Estar Corporativo",
    src: "/assets/partners/instituto-gestao-felicidade.png",
    scaleClass: "max-h-[54px] max-w-[162px]",
  },
] as const;

const PARTNERS_ROW_TWO: readonly PartnerLogoItem[] = [
  {
    id: "uniao-planetaria",
    name: "União Planetária",
    sector: "Cultura de Paz",
    src: "/assets/partners/uniao-planetaria.png",
    scaleClass: "max-h-[68px] max-w-[126px] drop-shadow-[0_1px_1.5px_rgba(22,32,51,0.55)]",
  },
  {
    id: "jardim-botanico",
    name: "Movimento Comunitário do Jardim Botânico",
    sector: "Comunidade · Brasília-DF",
    src: "/assets/partners/jardim-botanico.png",
    scaleClass: "max-h-[66px] max-w-[126px]",
  },
  {
    id: "the-hub",
    name: "THE HUB",
    sector: "Inovação & Comunidade",
    src: "/assets/partners/the-hub.png",
    scaleClass: "max-h-[62px] max-w-[120px]",
  },
  {
    id: "odisseia-academy",
    name: "Odisseia Academy",
    sector: "Educação Executiva",
    src: "/assets/partners/odisseia-academy.png",
    scaleClass: "max-h-[60px] max-w-[124px]",
  },
  {
    id: "ramada-brasilia",
    name: "Ramada by Wyndham Brasília Alvorada",
    sector: "Hospitalidade",
    src: "/assets/partners/ramada-brasilia.png",
    scaleClass: "max-h-[50px] max-w-[154px]",
  },
  {
    id: "plura",
    name: "Plura",
    sector: "Ecossistema Criativo",
    src: "/assets/partners/plura.png",
    scaleClass: "max-h-[46px] max-w-[138px]",
  },
  {
    id: "kaliope",
    name: "Kalíope Comunicação Corporativa",
    sector: "Comunicação Institucional",
    src: "/assets/partners/kaliope.png",
    scaleClass: "max-h-[54px] max-w-[152px]",
  },
  {
    id: "coti",
    name: "coti",
    sector: "Tecnologia & Pessoas",
    src: "/assets/partners/coti.png",
    scaleClass: "max-h-[54px] max-w-[134px]",
  },
  {
    id: "fair-job",
    name: "fair job",
    sector: "Futuro do Trabalho",
    src: "/assets/partners/fair-job.png",
    scaleClass: "max-h-[62px] max-w-[118px]",
  },
  {
    id: "lima-aceleradora",
    name: "lima aceleradora de times",
    sector: "Cultura & Liderança",
    src: "/assets/partners/lima-aceleradora.png",
    scaleClass: "max-h-[56px] max-w-[134px]",
  },
  {
    id: "uwake",
    name: "U!WAKE estilo de vida consciente",
    sector: "Bem-Estar Consciente",
    src: "/assets/partners/uwake.png",
    scaleClass: "max-h-[46px] max-w-[154px]",
  },
] as const;

const ALL_PARTNERS: readonly PartnerLogoItem[] = [...PARTNERS_ROW_ONE, ...PARTNERS_ROW_TWO];

function PartnerLogoCard({
  partner,
  compact = false,
}: {
  partner: PartnerLogoItem;
  compact?: boolean;
}) {
  return (
    <div
      title={`${partner.name} · ${partner.sector}`}
      className={`group relative flex items-center justify-center rounded-2xl border border-[#E8E2D5] dark:border-[#2B364B] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#CFC4AE] dark:hover:border-[#475569] shadow-[0_8px_24px_-18px_rgba(22,32,51,0.16)] hover:shadow-[0_18px_36px_-22px_rgba(22,32,51,0.28)] ${
        compact
          ? "h-[92px] px-4 py-3"
          : "shrink-0 w-[196px] sm:w-[216px] h-[94px] sm:h-[102px] px-5 py-3.5"
      }`}
    >
      <img
        src={partner.src}
        alt={partner.name}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className={`w-auto object-contain select-none opacity-85 saturate-[0.72] transition-all duration-300 group-hover:opacity-100 group-hover:saturate-100 group-hover:scale-[1.04] ${
          partner.scaleClass ?? "max-h-[56px] max-w-[144px]"
        }`}
      />
      <span className="pointer-events-none absolute inset-x-2 bottom-1.5 text-center text-[10px] font-medium text-[#4A5568] truncate opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
        {partner.name}
      </span>
    </div>
  );
}

export default function PartnersLogoMarquee() {
  const [isPaused, setIsPaused] = useState(false);
  const [viewAllGrid, setViewAllGrid] = useState(false);

  return (
    <section
      id="parceiros"
      aria-labelledby="partners-ecosystem-heading"
      className="relative overflow-hidden py-16 sm:py-20 bg-[#FFFDF9] dark:bg-[#131926] border-y border-[#E8E2D5] dark:border-[#242D3F]"
    >
      {/* Subtle 1px Warm Prism signature accent hairline along the top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-60"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #D71765 18%, #FEA917 40%, #FFBD0C 52%, #4EAD2B 70%, #00C2CB 84%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Accessible View/Motion Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs sm:text-sm font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
              Rede de Parceiros &amp; Alianças Institucionais
            </p>
            <h2
              id="partners-ecosystem-heading"
              className="font-editorial text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.15] [text-wrap:balance]"
            >
              Instituições, governos, universidades e comunidades que acreditam juntos com o
              Instituto.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4A5568] dark:text-slate-300 leading-relaxed">
              Ecossistema colaborativo que promove pesquisas, inspira políticas públicas de
              bem-estar e eleva o bem comum.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {!viewAllGrid && (
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#E5DEC9] dark:border-[#2B364B] bg-[#FAF9F5] dark:bg-[#171E2D] hover:bg-white dark:hover:bg-[#1E273B] text-xs font-semibold text-[#162033] dark:text-slate-200 inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                {isPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                    <span>Retomar faixa</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                    <span>Pausar movimento</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setViewAllGrid((prev) => !prev)}
              aria-expanded={viewAllGrid}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#E5DEC9] dark:border-[#2B364B] bg-white dark:bg-[#171E2D] hover:border-[#162033] dark:hover:border-slate-500 text-xs font-semibold text-[#162033] dark:text-slate-100 inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              {viewAllGrid ? (
                <>
                  <Rows2 className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Ver em faixa contínua</span>
                </>
              ) : (
                <>
                  <LayoutGrid className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Ver todos ({ALL_PARTNERS.length})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {viewAllGrid ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="list"
            aria-label="Lista completa de 23 parceiros institucionais do Instituto Felicidade para Todos"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5"
          >
            {ALL_PARTNERS.map((partner) => (
              <div key={partner.id} role="listitem">
                <PartnerLogoCard partner={partner} compact />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div
          className="partners-marquee-shell relative space-y-4"
          aria-label="Faixa contínua de parceiros institucionais do Instituto Felicidade para Todos"
        >
          {/* Soft architectural edge masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 lg:w-32 bg-gradient-to-r from-[#FFFDF9] via-[#FFFDF9]/85 to-transparent dark:from-[#131926] dark:via-[#131926]/85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 lg:w-32 bg-gradient-to-l from-[#FFFDF9] via-[#FFFDF9]/85 to-transparent dark:from-[#131926] dark:via-[#131926]/85"
          />

          {/* Row 1: Institutional, Academic & Public Policy Anchors (leftward calm glide) */}
          <div className="overflow-hidden py-1">
            <div
              className={`partners-marquee-left gap-4 pr-4 ${
                isPaused ? "partners-marquee-paused" : ""
              }`}
            >
              {PARTNERS_ROW_ONE.map((partner) => (
                <PartnerLogoCard key={`r1-a-${partner.id}`} partner={partner} />
              ))}
              {PARTNERS_ROW_ONE.map((partner) => (
                <div key={`r1-b-${partner.id}`} aria-hidden="true" className="shrink-0">
                  <PartnerLogoCard partner={partner} />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Community, Innovation, Culture & Corporate Ecosystem (opposing calm glide) */}
          <div className="overflow-hidden py-1">
            <div
              className={`partners-marquee-right gap-4 pr-4 ${
                isPaused ? "partners-marquee-paused" : ""
              }`}
            >
              {PARTNERS_ROW_TWO.map((partner) => (
                <PartnerLogoCard key={`r2-a-${partner.id}`} partner={partner} />
              ))}
              {PARTNERS_ROW_TWO.map((partner) => (
                <div key={`r2-b-${partner.id}`} aria-hidden="true" className="shrink-0">
                  <PartnerLogoCard partner={partner} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Subtle Bottom Context Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B] dark:text-slate-400">
        <p>
          <span className="font-semibold text-[#162033] dark:text-slate-200 tabular-nums">
            {ALL_PARTNERS.length} parceiros institucionais
          </span>{" "}
          · Setor público, academia, organismos internacionais, empresas e terceiro setor
        </p>
        <p className="hidden sm:block">
          {viewAllGrid
            ? "Passe o cursor sobre qualquer marca para destacar em cor plena"
            : "Passe o cursor sobre qualquer marca para pausar e destacar em cor plena"}
        </p>
      </div>
    </section>
  );
}
