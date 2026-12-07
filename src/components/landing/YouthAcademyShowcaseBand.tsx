import { Link } from "react-router-dom";
import { ArrowRight, Compass, FlaskConical, Sparkles, Trophy } from "lucide-react";
import permaHeroImg from "@/assets/images/youth_perma_studio_hero_1795871009770.jpg";
import scienceLabImg from "@/assets/images/youth_science_lab_articles_1795871011653.jpg";
import academyHubImg from "@/assets/images/youth_academy_hub_hero_1795871011172.jpg";
import constellationImg from "@/assets/images/youth_gamification_constellation_1795871013630.jpg";

const ACADEMY_PILLARS = [
  {
    kicker: "Estúdio PERMA+V · 6 Pilares",
    title: "18 Micro-Práticas & Radar Longitudinal",
    desc: "Emoções Positivas, Flow, Relacionamentos (CNV e Escuta 90/10), Propósito, Realizações (WOOP) e Vitalidade com respiração 4-6 guiada.",
    route: "/perma",
    cta: "Abrir Estúdio PERMA+V",
    image: permaHeroImg,
    imageAlt: "Prisma de cristal 3D iluminado em estúdio simbolizando os 6 pilares PERMA+V",
    icon: Compass,
  },
  {
    kicker: "Artigos Científicos Animados · 8 Labs",
    title: "Laboratórios Interativos com Nuance PAA",
    desc: "Museu de Ilusões, Atlas Corporal das Emoções (PNAS), Simulador de 85 Anos de Harvard e Contágio Social em 3 Graus — manipule as variáveis ao vivo.",
    route: "/artigos-interativos",
    cta: "Explorar Artigos Animados",
    image: scienceLabImg,
    imageAlt: "Escultura científica 3D de conexões neurais iluminadas em vidro fosco e latão",
    icon: FlaskConical,
  },
  {
    kicker: "Academia da Felicidade",
    title: "Jornada Modular Integrada aos 5 Módulos",
    desc: "Cada módulo do curso ganha uma narrativa de ciência da aprendizagem que conecta teoria, laboratório interativo e prática real de 5 minutos.",
    route: "/academia-felicidade",
    cta: "Entrar na Academia",
    image: academyHubImg,
    imageAlt: "Adolescentes brasileiros colaborando em ambiente biofílico de ciência do bem-estar",
    icon: Sparkles,
  },
  {
    kicker: "Gamificação Ética · FIB · ODS · BNCC",
    title: "Escudo de Sequência, Insígnias e Missões",
    desc: "Evolução por autonomia (sem rankings tóxicos): 10 níveis, 18 conquistas em 4 raridades, combo ético e proteção anti-culpa de sequência.",
    route: "/academia-felicidade",
    cta: "Ver Passaporte & Missões",
    image: constellationImg,
    imageAlt: "Esfera armilar de latão e bússola de cristal simbolizando maestria e florescimento",
    icon: Trophy,
  },
];

export default function YouthAcademyShowcaseBand() {
  return (
    <section
      id="academia-felicidade"
      aria-labelledby="academia-showcase-heading"
      className="py-16 sm:py-20 bg-[#FAF6EE] dark:bg-[#0D121D] border-y border-slate-200/80 dark:border-[#222B3D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
              Academia da Felicidade · Edição GameLab Científico
            </p>
            <h2
              id="academia-showcase-heading"
              className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F172A] dark:text-white leading-tight [text-wrap:balance]"
            >
              Laboratórios jogáveis, oficina de hábitos e gamificação ética dentro do curso
            </h2>
            <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
              Explore a Rede Viva com personagens 3D da escola, o Atlas Somático das 14 emoções
              (PNAS), o Observatório Holográfico dos 40% intencionais e a Arena de Hábitos com
              tutoria contextual da AlegrIA — direto no navegador, sem conta obrigatória.
            </p>
          </div>

          <Link
            to="/academia-felicidade"
            className="self-start lg:self-auto min-h-[46px] px-6 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>Explorar Academia da Felicidade</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ACADEMY_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.route}
                className="group rounded-2xl bg-white dark:bg-[#151C2B] border border-slate-200 dark:border-[#273043] hover:border-[#0F766E] dark:hover:border-[#5EEAD4] overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] relative overflow-hidden bg-slate-950">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold inline-flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.kicker}</span>
                    </p>
                    <h3 className="font-editorial text-lg font-semibold text-[#0F172A] dark:text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4] group-hover:underline">
                    <span>{item.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
