import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import {
  computeCoverflowSlot,
  normalizeCircularOffset,
  stepCircularIndex,
  type EcosystemPhoneItem,
} from "@/lib/escolas/ecosystemPhoneDeckEngine";
import { ECOSYSTEM_PHONE_IMAGES } from "./ecosystemPhoneImages";

interface EcosystemPhoneCoverflowProps {
  items: readonly EcosystemPhoneItem[];
  trackLabel: string;
  onSelectDeepDive: (item: EcosystemPhoneItem) => void;
}

export default function EcosystemPhoneCoverflow({
  items,
  trackLabel,
  onSelectDeepDive,
}: EcosystemPhoneCoverflowProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const pointerStartX = useRef<number | null>(null);

  // Reinicia foco no primeiro card ao trocar de trilha
  useEffect(() => {
    setActiveIndex(0);
  }, [items]);

  // Detecta viewport compacto para exibir 3 celulares limpos no mobile e 5 no desktop
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsCompactViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const safeIndex = items.length > 0 ? activeIndex % items.length : 0;
  const activeItem = items[safeIndex] ?? items[0];

  const handleStep = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => stepCircularIndex(prev, delta, items.length));
    },
    [items.length],
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      handleStep(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      handleStep(-1);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const deltaX = event.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(deltaX) > 48) {
      handleStep(deltaX < 0 ? 1 : -1);
    }
  };

  if (!activeItem) return null;

  return (
    <div
      role="region"
      aria-roledescription="carrossel 3D"
      aria-label={`Vitrine interativa em smartphones — ${trackLabel}`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] rounded-3xl"
    >
      {/* Palco 3D em Perspectiva (Fundo Editorial Luminoso + Pinceladas Neon FPT Suaves) */}
      <div
        className="relative h-[590px] sm:h-[620px] flex items-center justify-center overflow-hidden rounded-3xl"
        style={{
          perspective: "1450px",
          background:
            "radial-gradient(ellipse 68% 58% at 50% 46%, rgba(255,255,255,0.92) 0%, rgba(245,241,232,0.55) 68%, rgba(245,241,232,0) 100%)",
        }}
      >
        {/* Pinceladas Neon Suaves FPT (Inovação e Energia Sutil sem Competir com os Smartphones) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 620"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 w-full h-full z-0 opacity-90"
        >
          <defs>
            <filter id="fptSoftNeonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="12" result="softBlur" />
              <feMerge>
                <feMergeNode in="softBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="fptBrushTurquesaVerde" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00C2CB" stopOpacity="0" />
              <stop offset="28%" stopColor="#00C2CB" stopOpacity="0.44" />
              <stop offset="68%" stopColor="#4EAD2B" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#4EAD2B" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="fptBrushSolarMagenta" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFBD0C" stopOpacity="0" />
              <stop offset="32%" stopColor="#FEA917" stopOpacity="0.38" />
              <stop offset="70%" stopColor="#D71765" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#D71765" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="fptBrushCyanGold" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00C2CB" stopOpacity="0" />
              <stop offset="45%" stopColor="#00C2CB" stopOpacity="0.28" />
              <stop offset="80%" stopColor="#FFBD0C" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#FFBD0C" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Pincelada energética superior esquerda -> direita (Turquesa + Verde FPT) */}
          <path
            d="M 40 215 C 240 120, 460 135, 650 225 C 835 312, 995 290, 1170 190"
            fill="none"
            stroke="url(#fptBrushTurquesaVerde)"
            strokeWidth="22"
            strokeLinecap="round"
            filter="url(#fptSoftNeonGlow)"
          />
          {/* Filete fino luminoso acompanhando a pincelada */}
          <path
            d="M 110 232 C 300 155, 495 162, 675 244 C 850 322, 995 304, 1125 215"
            fill="none"
            stroke="url(#fptBrushTurquesaVerde)"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Pincelada energética inferior (Amarelo Solar + Âmbar + Magenta FPT) */}
          <path
            d="M 75 438 C 280 510, 485 452, 690 388 C 870 332, 1020 356, 1145 436"
            fill="none"
            stroke="url(#fptBrushSolarMagenta)"
            strokeWidth="24"
            strokeLinecap="round"
            filter="url(#fptSoftNeonGlow)"
          />
          <path
            d="M 155 452 C 350 508, 530 460, 715 404 C 875 356, 1000 374, 1095 438"
            fill="none"
            stroke="url(#fptBrushSolarMagenta)"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.72"
          />

          {/* Traço diagonal orgânico sutil de profundidade */}
          <path
            d="M 170 130 C 420 260, 760 220, 1045 470"
            fill="none"
            stroke="url(#fptBrushCyanGold)"
            strokeWidth="12"
            strokeLinecap="round"
            filter="url(#fptSoftNeonGlow)"
            opacity="0.55"
          />
        </svg>

        {/* Sombra ambiental suave sob o smartphone central */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 w-[270px] sm:w-[320px] h-8 rounded-full blur-xl opacity-35 z-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(22,32,51,0.55) 0%, rgba(22,32,51,0) 72%)",
          }}
        />

        {/* Botão Flutuante Esquerdo */}
        <button
          type="button"
          onClick={() => handleStep(-1)}
          aria-label="Ver módulo ou eixo anterior no carrossel"
          className="absolute left-1 sm:left-2 lg:left-3 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/95 hover:bg-white text-[#162033] border border-[#DDD5C7] shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75]"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Botão Flutuante Direito */}
        <button
          type="button"
          onClick={() => handleStep(1)}
          aria-label="Ver próximo módulo ou eixo no carrossel"
          className="absolute right-1 sm:right-2 lg:right-3 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/95 hover:bg-white text-[#162033] border border-[#DDD5C7] shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75]"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Leque 3D de Smartphones Brancos Perolados */}
        <div className="relative w-full h-full flex items-center justify-center">
          {items.map((item, idx) => {
            const offset = normalizeCircularOffset(idx, safeIndex, items.length);
            const slot = computeCoverflowSlot(offset, isCompactViewport);
            const imageFailed = Boolean(failedImages[item.id]);

            return (
              <motion.div
                key={item.id}
                initial={false}
                animate={{
                  x: `${slot.translateXPercent}%`,
                  y: `${slot.translateYPercent}%`,
                  scale: slot.scale,
                  rotateY: slot.rotateYDeg,
                  opacity: slot.opacity,
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.01 }
                    : { type: "spring", stiffness: 250, damping: 28, mass: 0.9 }
                }
                style={{
                  zIndex: slot.zIndex,
                  transformStyle: "preserve-3d",
                  pointerEvents: slot.interactive ? "auto" : "none",
                }}
                aria-hidden={!slot.visible}
                className="absolute w-[286px] sm:w-[314px]"
              >
                {/* Moldura Solar Prism exclusivamente no celular em foco (alinhada aos frames dos vídeos) */}
                <div
                  className="relative rounded-[44px] p-[2.5px] transition-shadow duration-300"
                  style={{
                    background: slot.isCenter
                      ? "linear-gradient(135deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)"
                      : "linear-gradient(180deg, #E7E1D6 0%, #D7CFC1 100%)",
                    boxShadow: slot.isCenter
                      ? "0 28px 60px -16px rgba(22, 32, 51, 0.28), 0 10px 24px -10px rgba(215, 23, 101, 0.14)"
                      : "0 18px 38px -16px rgba(22, 32, 51, 0.16)",
                  }}
                >
                  {/* Botões físicos laterais sutis do smartphone branco */}
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -left-[4px] top-24 w-[3px] h-8 rounded-l-full bg-[#D8D1C4]"
                  />
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -left-[4px] top-36 w-[3px] h-11 rounded-l-full bg-[#D8D1C4]"
                  />
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -right-[4px] top-32 w-[3px] h-12 rounded-r-full bg-[#D8D1C4]"
                  />

                  {/* Chassi Branco Perolado Moderno */}
                  <div className="rounded-[41.5px] bg-[#FCFBF8] p-[8px] sm:p-[9px]">
                    {/* Tela Interna do Smartphone */}
                    <div className="relative h-[514px] sm:h-[536px] rounded-[34px] overflow-hidden bg-white border border-[#EAE4D8] flex flex-col">
                      {/* Metade Superior: Fotografia Estúdio Hollywood + Dynamic Island */}
                      <div className="relative h-[228px] sm:h-[242px] shrink-0 overflow-hidden bg-[#162033]">
                        {!imageFailed ? (
                          <img
                            src={ECOSYSTEM_PHONE_IMAGES[item.imageKey]}
                            alt={item.imageAlt}
                            referrerPolicy="no-referrer"
                            loading={Math.abs(offset) <= 1 ? "eager" : "lazy"}
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                            }
                            style={{ objectPosition: item.imagePosition ?? "50% 35%" }}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div
                            className="w-full h-full flex items-center justify-center p-6 text-center text-white"
                            style={{
                              background: `linear-gradient(135deg, #162033 0%, ${item.accentHex} 100%)`,
                            }}
                          >
                            <span className="font-display font-bold text-lg">{item.title}</span>
                          </div>
                        )}

                        {/* Scrim Editorial Medido para Contraste AA */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(to top, rgba(16,24,39,0.92) 0%, rgba(16,24,39,0.34) 48%, rgba(16,24,39,0.08) 100%)",
                          }}
                        />

                        {/* Dynamic Island Minimalista */}
                        <div
                          aria-hidden="true"
                          className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[74px] h-[18px] rounded-full bg-[#0F172A]/90 flex items-center justify-end pr-2"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#1E293B] border border-white/15" />
                        </div>

                        {/* Kicker limpo em 1 linha (sem pill) e Título na base da fotografia */}
                        <div className="absolute inset-x-0 bottom-0 px-4 pb-3.5 pt-8 text-white">
                          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#FFBD0C] truncate">
                            {item.orderLabel} · {item.kicker}
                          </p>
                          <h3 className="mt-1 font-display font-bold text-[17px] sm:text-[18px] leading-snug text-white [text-wrap:balance]">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      {/* Metade Inferior: Narrativa Editorial + 3 Princípios + CTA */}
                      <div className="flex-1 bg-[#FDFBF7] px-4 pt-3.5 pb-3 flex flex-col justify-between">
                        <div>
                          <p className="text-[12.5px] text-[#334155] leading-relaxed mb-3">
                            {item.hook}
                          </p>

                          <ul className="space-y-2">
                            {item.principles.map((principle) => (
                              <li
                                key={principle}
                                className="flex items-start gap-2 text-[12px] text-[#162033] leading-snug"
                              >
                                <CheckCircle2
                                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                  style={{ color: item.accentHex }}
                                  aria-hidden="true"
                                />
                                <span>{principle}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-3">
                          {slot.isCenter ? (
                            <button
                              type="button"
                              onClick={() => onSelectDeepDive(item)}
                              className="w-full min-h-[42px] px-4 py-2.5 rounded-full text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm transition-transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#162033]"
                              style={{ backgroundColor: item.accentHex }}
                            >
                              <span>{item.ctaLabel}</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setActiveIndex(idx)}
                              aria-label={`Centralizar ${item.orderLabel}: ${item.title}`}
                              className="w-full min-h-[42px] px-4 py-2.5 rounded-full bg-white hover:bg-[#F3EFE6] border border-[#DDD5C7] text-[#162033] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <span>Ver em destaque</span>
                            </button>
                          )}

                          {/* Home Indicator realista */}
                          <div
                            aria-hidden="true"
                            className="w-24 h-1 rounded-full bg-[#162033]/20 mx-auto mt-2.5"
                          />
                        </div>
                      </div>

                      {/* Clique em qualquer área do celular lateral traz ao centro */}
                      {!slot.isCenter && slot.interactive && (
                        <button
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Trazer ${item.orderLabel} (${item.title}) para o centro`}
                          className="absolute inset-0 z-10 bg-transparent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B6E75]"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Barra de Navegação e Índice Editorial Centralizada sob o Smartphone Principal */}
      <div className="mt-4 flex flex-col items-center justify-center gap-3 px-2 text-center">
        <div
          role="tablist"
          aria-label={`Selecionar tela de ${trackLabel}`}
          className="flex items-center gap-1.5 flex-wrap justify-center"
        >
          {items.map((item, idx) => {
            const isCurrent = idx === safeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`${item.orderLabel}: ${item.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] ${
                  isCurrent
                    ? "w-8 bg-[#162033] dark:bg-white"
                    : "w-2.5 bg-[#CFC6B6] hover:bg-[#9D9382] dark:bg-slate-600"
                }`}
              />
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 flex items-center justify-center gap-2 flex-wrap"
        >
          <span className="font-mono font-bold tabular-nums text-[#162033] dark:text-white">
            {String(safeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[#162033] dark:text-white">
            {activeItem.orderLabel}
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            —
          </span>
          <span className="hidden sm:inline">{activeItem.title}</span>
        </div>
      </div>
    </div>
  );
}
