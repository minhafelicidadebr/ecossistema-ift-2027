import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import { FPT_LOGO_PETALS, type FptPetalPalette } from "@/lib/warm-prism-home/knowledgeTreeEngine";

interface InstitutionalTestimonial {
  id: string;
  name: string;
  role: string;
  institution: string;
  quote: string;
  avatarSrc: string;
  petal: FptPetalPalette;
}

const INSTITUTIONAL_TESTIMONIALS: readonly InstitutionalTestimonial[] = [
  {
    id: "fatima-gavioli",
    name: "Dra. Fátima Gavioli",
    role: "Secretária de Estado da Educação",
    institution: "Seduc-GO",
    quote:
      "Está sendo um trabalho lindo, que impressiona muito. Pretendemos utilizar os dados da FIB Escolar em outras iniciativas da Seduc, cruzando dados para trabalhos complementares, como a Educação Socioemocional.",
    avatarSrc: "/assets/testimonials/fatima-gavioli.jpg",
    petal: FPT_LOGO_PETALS.magenta,
  },
  {
    id: "joaquim-trindade",
    name: "Joaquim Trindade",
    role: "Chefe da Ouvidoria",
    institution: "Seduc-GO",
    quote:
      "Temos um material muito rico para explorar a partir de agora. Ele ajudará a definir quais desafios nós temos — uma ferramenta construída cientificamente para acompanhar se atingimos nossos objetivos pedagógicos.",
    avatarSrc: "/assets/testimonials/joaquim-trindade.jpg",
    petal: FPT_LOGO_PETALS.cyan,
  },
  {
    id: "melina-alves",
    name: "Melina Alves",
    role: "CEO & Especialista em Inovação",
    institution: "DuxCoworkers",
    quote:
      "Muito feliz em contribuir com minha experiência em processos de inovação para o desenvolvimento das tecnologias de inovação educacional ofertadas dentro do Programa BNCC.",
    avatarSrc: "/assets/testimonials/melina-alves.jpg",
    petal: FPT_LOGO_PETALS.amber,
  },
  {
    id: "henrique-ziller",
    name: "Henrique Ziller",
    role: "Controlador-Geral do Estado de Goiás",
    institution: "CGE-GO · Estudantes de Atitude",
    quote:
      "As políticas públicas estão impactando a felicidade do cidadão? A partir dessa pergunta, surgiu a ideia de trabalhar a pesquisa FIB no Estudantes de Atitude, e ela foi muito bem-sucedida.",
    avatarSrc: "/assets/testimonials/henrique-ziller.jpg",
    petal: FPT_LOGO_PETALS.green,
  },
];

const AUTO_ADVANCE_MS = 7500;

export default function ProjectsTestimonialSlider() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const current = INSTITUTIONAL_TESTIMONIALS[activeIndex];

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % INSTITUTIONAL_TESTIMONIALS.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + INSTITUTIONAL_TESTIMONIALS.length) % INSTITUTIONAL_TESTIMONIALS.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % INSTITUTIONAL_TESTIMONIALS.length);
  };

  return (
    <aside
      data-testid="projects-testimonial-slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Depoimentos reais de lideranças públicas e parceiros sobre a Pesquisa FIB e inovação educacional"
      className="relative pt-6 border-t border-[#E4DDD0] dark:border-[#242D3F] lg:pt-0 lg:border-t-0 lg:border-l lg:pl-9 flex flex-col justify-between min-h-[228px]"
    >
      {/* Frameless Top Editorial Meta Bar */}
      <div className="flex items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <svg
            viewBox="0 0 32 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-[15px] shrink-0"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="fpt-quote-inline-grad"
                x1="0"
                y1="0"
                x2="32"
                y2="24"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor={current.petal.hex} />
                <stop offset="55%" stopColor="#FFBD0C" />
                <stop offset="100%" stopColor="#00C2CB" />
              </linearGradient>
            </defs>
            <path
              d="M12.2 2.4C6.6 4.4 2.8 9.2 2.8 15.1C2.8 19.4 5.5 22 9.1 22C12.3 22 14.6 19.7 14.6 16.8C14.6 14 12.6 12 9.9 12C9.2 12 8.5 12.1 7.9 12.4C8.4 9.2 10.6 6.8 13.7 5.5L12.2 2.4ZM27.6 2.4C22 4.4 18.2 9.2 18.2 15.1C18.2 19.4 20.9 22 24.5 22C27.7 22 30 19.7 30 16.8C30 14 28 12 25.3 12C24.6 12 23.9 12.1 23.3 12.4C23.8 9.2 26 6.8 29.1 5.5L27.6 2.4Z"
              fill="url(#fpt-quote-inline-grad)"
            />
          </svg>
          <p className="text-xs font-semibold text-[#4A5568] dark:text-slate-300 truncate">
            Vozes reais do ecossistema{" "}
            <span className="font-mono tabular-nums text-[#64748B] dark:text-slate-400">
              · 0{activeIndex + 1}/0{INSTITUTIONAL_TESTIMONIALS.length}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Retomar transição automática" : "Pausar transição automática"}
            title={isPaused ? "Retomar" : "Pausar"}
            className="w-7 h-7 rounded-lg text-[#64748B] hover:text-[#162033] dark:text-slate-400 dark:hover:text-white hover:bg-[#EFECE3] dark:hover:bg-slate-800 inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Depoimento anterior"
            className="w-7 h-7 rounded-lg text-[#4A5568] hover:text-[#162033] dark:text-slate-300 dark:hover:text-white hover:bg-[#EFECE3] dark:hover:bg-slate-800 inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Próximo depoimento"
            className="w-7 h-7 rounded-lg text-[#4A5568] hover:text-[#162033] dark:text-slate-300 dark:hover:text-white hover:bg-[#EFECE3] dark:hover:bg-slate-800 inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Unboxed Editorial Pull-Quote Directly on Section Canvas */}
      <div className="flex-1 flex flex-col justify-between py-1" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <blockquote className="font-editorial text-[16px] sm:text-[17.5px] font-medium text-[#162033] dark:text-slate-100 leading-[1.52]">
              “{current.quote}”
            </blockquote>

            {/* Authentic Portrait + Clean Attribution */}
            <div className="flex items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="p-[1.5px] rounded-full shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${current.petal.hex}, #FFBD0C)`,
                  }}
                >
                  <span className="block w-10 h-10 rounded-full overflow-hidden bg-[#EFEAE0] ring-2 ring-[#FAF9F5] dark:ring-[#111622]">
                    <img
                      src={current.avatarSrc}
                      alt={`Retrato de ${current.name}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top scale-[1.12]"
                    />
                  </span>
                </span>
                <div className="min-w-0">
                  <p className="font-editorial text-[15px] font-semibold text-[#162033] dark:text-white leading-tight truncate">
                    {current.name}
                  </p>
                  <p className="text-xs text-[#4A5568] dark:text-slate-300 truncate mt-0.5">
                    {current.role} ·{" "}
                    <span className="font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                      {current.institution}
                    </span>
                  </p>
                </div>
              </div>

              <div
                className="hidden sm:flex items-center gap-0.5 shrink-0"
                aria-label="Avaliação 5 de 5 estrelas"
              >
                {[0, 1, 2, 3, 4].map((starIdx) => (
                  <Star
                    key={starIdx}
                    className="w-3.5 h-3.5 fill-[#FFBD0C] text-[#FFBD0C]"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Whisper-Thin Interactive Slide Progress Hairlines */}
      <div className="flex items-center gap-1.5 pt-4">
        {INSTITUTIONAL_TESTIMONIALS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Ver depoimento de ${item.name}`}
              aria-current={isActive ? "true" : undefined}
              className="group flex-1 py-1.5 cursor-pointer focus-visible:outline-none"
            >
              <span
                className="block h-[2px] w-full rounded-full transition-all duration-300"
                style={{
                  backgroundColor: isActive ? item.petal.hex : undefined,
                }}
              >
                {!isActive && (
                  <span className="block h-full w-full rounded-full bg-[#E2DACB] dark:bg-slate-700 group-hover:bg-[#CBBFA9] transition-colors" />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
