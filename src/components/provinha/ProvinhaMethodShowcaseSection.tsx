import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Gift,
  Heart,
  HeartHandshake,
  RotateCw,
  Sparkles,
} from "lucide-react";
import {
  IMPACT_WHEEL_SLICES,
  PEDAGOGICAL_ROADMAP_STEPS,
  openProvinhaNovidadePopout,
} from "@/lib/provinha-da-alegria/provinhaAlegria2Engine";
import { PrestigeDiplomaCanvasPreview } from "./PrestigeDiplomaCanvasPreview";
import { PartnerEducationModal } from "./PartnerEducationModal";

function polarToXY(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function buildMiniSlicePath(cx: number, cy: number, r: number, start: number, end: number) {
  const s = polarToXY(cx, cy, r, start);
  const e = polarToXY(cx, cy, r, end);
  return `M ${cx} ${cy} L ${s.x} ${s.y} A ${r} ${r} 0 0 1 ${e.x} ${e.y} Z`;
}

const SLICE_GRADIENT_LIGHT: Record<string, string> = {
  individual: "#2BD9E2",
  familia: "#F04A8C",
  escola: "#6ED046",
  professor: "#FFCA38",
  sociedade: "#9D6BFF",
};

const RIM_BULBS = Array.from({ length: 20 }, (_, idx) => {
  const pos = polarToXY(120, 120, 108, idx * 18);
  return { idx, x: pos.x, y: pos.y, warm: idx % 2 === 0 };
});

/**
 * Vitrine Editorial na página Ciência do Bem-Estar (logo abaixo dos 5 Módulos):
 * Apresenta o ciclo Provinha da Alegria 2.0 com Vitrine Dupla Alternada
 * (Diplominha Guilloché Ao Vivo ↔ Roleta 3D Solar Detalhada Girando) + Reconhecimentos Parceiros da Educação.
 */
export function ProvinhaMethodShowcaseSection() {
  const shouldReduceMotion = useReducedMotion();
  const [showcaseSlide, setShowcaseSlide] = useState<"diploma" | "roleta">("diploma");
  const [isPaused, setIsPaused] = useState(false);
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setShowcaseSlide((prev) => (prev === "diploma" ? "roleta" : "diploma"));
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

  const sliceDeg = 360 / IMPACT_WHEEL_SLICES.length;

  return (
    <section
      aria-label="Provinha da Alegria 2.0, Diplominha ao Vivo e Roleta do Bem-Estar"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      {/* Moldura Externa Prisma Solar (5 Pétalas IFT) */}
      <div
        className="rounded-[28px] p-[1.5px] shadow-[0_24px_60px_-24px_rgba(0,180,216,0.22),0_12px_32px_-16px_rgba(232,62,140,0.16)]"
        style={{
          background:
            "linear-gradient(135deg, #00B4D8 0%, #48BB78 26%, #F59E0B 52%, #FEA917 76%, #E83E8C 100%)",
        }}
      >
        <div className="rounded-[26.5px] bg-[#FFFDF8] dark:bg-[#121A2A] p-6 sm:p-8 lg:p-9 space-y-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            {/* Narrativa & CTAs */}
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF]">
                Novidade nos 5 Módulos · Neuroaprendizagem + Parceiros da Educação
              </p>

              <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#162033] dark:text-white leading-[1.12]">
                Provinha da Alegria 2.0:{" "}
                <span className="text-[#0B6E75] dark:text-[#2DD4BF]">
                  Diplominha ao Vivo
                </span>{" "}
                &amp; Roleta do Impacto Positivo
              </h2>

              <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                Ao concluir cada módulo, responda a 5 questões leves, escreva seu nome para ver seu{" "}
                <strong className="text-[#162033] dark:text-white">
                  Diplominha em Pergaminho Guilloché nascer em tempo real
                </strong>{" "}
                e gire a{" "}
                <strong className="text-[#162033] dark:text-white">
                  Roleta do Bem-Estar
                </strong>{" "}
                — concorrendo a benefícios pessoais, poemas ilustrados em PDF para a família ou
                professores, ações na escola e impacto social apoiados por{" "}
                <strong className="text-[#162033] dark:text-white">
                  Reconhecimentos · Parceiros da Educação
                </strong>
                .
              </p>

              {/* CTAs Principais */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  data-testid="showcase-open-method-btn"
                  onClick={() => openProvinhaNovidadePopout("metodo")}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-gradient-to-r from-[#0B6E75] via-[#0099B8] to-[#D71765] hover:opacity-95 text-white text-sm font-extrabold shadow-md transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Entenda melhor o método · Testar Diplominha &amp; Roleta</span>
                </button>

                <button
                  type="button"
                  onClick={() => openProvinhaNovidadePopout("roleta")}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-xl border border-[#D71765]/35 bg-[#FDF0F5] dark:bg-pink-950/30 hover:bg-[#FCE2EC] text-[#9F1249] dark:text-pink-300 text-sm font-bold transition-colors cursor-pointer"
                >
                  <Gift className="w-4 h-4" aria-hidden="true" />
                  <span>Girar Roleta Demo</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPartnerModalOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-[#0B6E75]/30 bg-white dark:bg-slate-900 hover:bg-[#EFFCFC] dark:hover:bg-teal-950/30 text-xs sm:text-sm font-bold text-[#0B6E75] dark:text-[#2DD4BF] transition-colors cursor-pointer"
                >
                  <HeartHandshake className="w-4 h-4 text-[#E83E8C]" aria-hidden="true" />
                  <span>Quero ser Parceiro da Educação</span>
                </button>

                <Link
                  to="/mural-gentilezas"
                  data-testid="showcase-kudos-mural-cta"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-[#D71765]/35 bg-white dark:bg-slate-900 hover:bg-[#FDF0F5] dark:hover:bg-pink-950/30 text-xs sm:text-sm font-bold text-[#9F1249] dark:text-pink-300 transition-colors whitespace-nowrap"
                >
                  <Heart className="w-4 h-4 text-[#D71765] fill-[#D71765]/15" aria-hidden="true" />
                  <span>Mural de Gentilezas (Kudos)</span>
                </Link>

                <Link
                  to="/provinha-da-alegria"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2 text-sm font-bold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline whitespace-nowrap"
                >
                  <span>Abrir Central das 40 Provinhas</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Vitrine Dupla Alternada: Diplominha Guilloché ↔ Roleta 3D Solar Detalhada (Sem Fundo Escuro!) */}
            <div
              className="lg:col-span-5 space-y-3"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Seletor elegante Diplominha | Roleta 3D */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5B6475] dark:text-slate-400">
                  Prévia Interativa
                </span>
                <div
                  role="tablist"
                  aria-label="Alternar prévia entre Diplominha e Roleta 3D"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F2ECE0] dark:bg-slate-900 border border-[#E5DAC5] dark:border-slate-800"
                >
                  <button
                    type="button"
                    role="tab"
                    data-testid="showcase-toggle-diploma"
                    aria-selected={showcaseSlide === "diploma"}
                    onClick={() => setShowcaseSlide("diploma")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      showcaseSlide === "diploma"
                        ? "bg-white dark:bg-slate-800 text-[#162033] dark:text-white shadow-xs"
                        : "text-[#5B6475] dark:text-slate-400 hover:text-[#162033]"
                    }`}
                  >
                    <Award className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                    <span>Diplominha</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    data-testid="showcase-toggle-roleta"
                    aria-selected={showcaseSlide === "roleta"}
                    onClick={() => setShowcaseSlide("roleta")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      showcaseSlide === "roleta"
                        ? "bg-white dark:bg-slate-800 text-[#162033] dark:text-white shadow-xs"
                        : "text-[#5B6475] dark:text-slate-400 hover:text-[#162033]"
                    }`}
                  >
                    <RotateCw className="w-3.5 h-3.5 text-[#E83E8C]" aria-hidden="true" />
                    <span>Roleta 3D</span>
                  </button>
                </div>
              </div>

              <div className="relative min-h-[268px]">
                <AnimatePresence mode="wait">
                  {showcaseSlide === "diploma" ? (
                    <motion.div
                      key="slide-diploma"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28 }}
                      className="space-y-2"
                    >
                      <button
                        type="button"
                        onClick={() => openProvinhaNovidadePopout("diploma")}
                        aria-label="Abrir atelier do Diplominha ao vivo para digitar seu nome"
                        className="group block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4D8] rounded-2xl transition-transform hover:-translate-y-0.5"
                      >
                        <PrestigeDiplomaCanvasPreview
                          studentName="Marina Oliveira"
                          track="bem-estar"
                          trackLabel="Ciência do Bem-Estar (Jovens)"
                          moduleTitle="As Grandes Mentiras Sobre Ser Feliz"
                          gradeTen={10}
                          scorePercent={100}
                          xpEarned={125}
                          certificateCode="IFT-PA-2026-SOLAR"
                          issuedAtIso="2026-12-05T12:00:00.000Z"
                          distinction
                          partnerName="Rede Cine & Cultura Viva"
                          partnerCategory="Parceiro da Educação"
                          partnerMonogram="CCV"
                          compact
                        />
                      </button>
                      <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#8C5A12] dark:text-amber-300">
                        <Award className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Clique no Diplominha acima para digitar seu nome ao vivo</span>
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="slide-roleta"
                      data-testid="showcase-mini-roulette-card"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28 }}
                      className="space-y-2"
                    >
                      {/* Cartão Solar Luminoso com Roleta 3D Estúdio (Idêntica à Real, Zero Texto Vazando!) */}
                      <button
                        type="button"
                        onClick={() => openProvinhaNovidadePopout("roleta")}
                        aria-label="Abrir e girar a Roleta 3D do Bem-Estar"
                        className="group relative w-full min-h-[268px] rounded-2xl border border-[#E6D6AE] dark:border-slate-700 bg-gradient-to-br from-[#FFFDF8] via-[#FEF9EC] to-[#EFFCFC] dark:from-[#152033] dark:via-[#162436] dark:to-[#11272C] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden shadow-[0_20px_50px_-20px_rgba(11,110,117,0.22),0_10px_24px_-12px_rgba(255,189,12,0.24)] cursor-pointer text-left hover:-translate-y-0.5 transition-transform"
                      >
                        {/* Halo prismático suave por trás da roleta */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -left-8 -bottom-10 w-60 h-60 rounded-full opacity-55"
                          style={{
                            background:
                              "radial-gradient(circle, rgba(255,189,12,0.32) 0%, rgba(0,194,203,0.18) 52%, transparent 72%)",
                          }}
                        />

                        {/* Roleta 3D Estúdio com Moldura Metálica Dupla, 20 LEDs e Fatias com Gradiente Radial */}
                        <div
                          className="relative shrink-0 w-[192px] h-[192px] sm:w-[204px] sm:h-[204px] flex items-center justify-center"
                          style={{ perspective: "700px" }}
                        >
                          {/* Sombra elíptica realista no plano solar */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 w-[76%] h-4 rounded-full bg-[#162033]/22 blur-[6px]"
                          />

                          {/* Ponteiro Metálico 3D às 12h (idêntico à roleta real) */}
                          <div
                            className="absolute -top-2 left-1/2 -translate-x-1/2 z-30 drop-shadow-[0_4px_6px_rgba(15,23,42,0.4)]"
                            aria-hidden="true"
                          >
                            <svg width="30" height="33" viewBox="0 0 40 44">
                              <defs>
                                <linearGradient id="showcasePinGold" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#FFF0B8" />
                                  <stop offset="45%" stopColor="#E6B23C" />
                                  <stop offset="100%" stopColor="#946611" />
                                </linearGradient>
                              </defs>
                              <path
                                d="M20 42 L5 13 C3 8 6.5 2 13 2 L27 2 C33.5 2 37 8 35 13 Z"
                                fill="#162033"
                                stroke="url(#showcasePinGold)"
                                strokeWidth="3.2"
                              />
                              <circle cx="20" cy="13" r="5" fill="url(#showcasePinGold)" />
                              <circle cx="20" cy="13" r="2" fill="#FFFDF8" />
                            </svg>
                          </div>

                          {/* Disco 3D com leve inclinação espacial e rotação suave */}
                          <div
                            className="relative w-full h-full rounded-full transition-transform duration-500 group-hover:scale-[1.03]"
                            style={{
                              transform: "rotateX(10deg) rotateY(-6deg)",
                              transformStyle: "preserve-3d",
                            }}
                          >
                            <svg
                              viewBox="0 0 240 240"
                              className="w-full h-full drop-shadow-[0_14px_24px_rgba(15,23,42,0.26)]"
                            >
                              <defs>
                                <linearGradient id="showcaseBezelGold" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#FBF0C9" />
                                  <stop offset="30%" stopColor="#DFB145" />
                                  <stop offset="68%" stopColor="#8F6314" />
                                  <stop offset="100%" stopColor="#F2D78B" />
                                </linearGradient>
                                <radialGradient id="showcaseGlossDome" cx="35%" cy="28%" r="68%">
                                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
                                  <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.05" />
                                  <stop offset="100%" stopColor="#0F172A" stopOpacity="0.16" />
                                </radialGradient>
                                {IMPACT_WHEEL_SLICES.map((slice) => (
                                  <radialGradient
                                    key={`mini-grad-${slice.id}`}
                                    id={`mini-slice-grad-${slice.id}`}
                                    cx="50%"
                                    cy="50%"
                                    r="65%"
                                  >
                                    <stop
                                      offset="0%"
                                      stopColor={SLICE_GRADIENT_LIGHT[slice.id] ?? slice.colorHex}
                                    />
                                    <stop offset="82%" stopColor={slice.colorHex} />
                                    <stop offset="100%" stopColor="#162033" stopOpacity="0.88" />
                                  </radialGradient>
                                ))}
                                <clipPath id="showcaseWheelClip">
                                  <circle cx="120" cy="120" r="98" />
                                </clipPath>
                              </defs>

                              {/* Aro Externo Metálico Dourado */}
                              <circle
                                cx="120"
                                cy="120"
                                r="118"
                                fill="url(#showcaseBezelGold)"
                                stroke="#8C5D10"
                                strokeWidth="1.5"
                              />
                              {/* Anel Escuro dos 20 LEDs (igual à roleta real) */}
                              <circle cx="120" cy="120" r="112" fill="#131C2E" />
                              {/* Filete Claro Interno */}
                              <circle cx="120" cy="120" r="101" fill="#FFFDF8" />

                              {/* 20 Lâmpadas LED Perimetrais */}
                              {RIM_BULBS.map((bulb) => (
                                <circle
                                  key={bulb.idx}
                                  cx={bulb.x}
                                  cy={bulb.y}
                                  r={bulb.warm ? 2.4 : 1.9}
                                  fill={bulb.warm ? "#FFF4C2" : "#FFBD0C"}
                                />
                              ))}

                              {/* Fatias Giratórias com shortLabel (100% contido dentro de cada fatia) */}
                              <g clipPath="url(#showcaseWheelClip)">
                                <g
                                  className={
                                    shouldReduceMotion
                                      ? ""
                                      : "origin-[120px_120px] animate-[spin_14s_linear_infinite]"
                                  }
                                >
                                  {IMPACT_WHEEL_SLICES.map((slice, idx) => {
                                    const start = idx * sliceDeg;
                                    const end = (idx + 1) * sliceDeg;
                                    const mid = start + sliceDeg / 2;
                                    const labelPos = polarToXY(120, 120, 74, mid);
                                    const permaPos = polarToXY(120, 120, 47, mid);
                                    return (
                                      <g key={slice.id}>
                                        <path
                                          d={buildMiniSlicePath(120, 120, 98, start, end)}
                                          fill={`url(#mini-slice-grad-${slice.id})`}
                                          stroke="#FFFDF8"
                                          strokeWidth="2.4"
                                        />
                                        {/* Nome curto limpo (Individual, Família, Escola, Professor, Sociedade) */}
                                        <text
                                          x={labelPos.x}
                                          y={labelPos.y}
                                          fill="#FFFFFF"
                                          fontSize="11"
                                          fontWeight="800"
                                          letterSpacing="0.02em"
                                          textAnchor="middle"
                                          dominantBaseline="central"
                                          transform={`rotate(${mid}, ${labelPos.x}, ${labelPos.y})`}
                                          style={{
                                            textShadow: "0 1px 2px rgba(15,23,42,0.65)",
                                          }}
                                        >
                                          {slice.shortLabel}
                                        </text>
                                        {/* Medalha PERMA centralizada */}
                                        <circle
                                          cx={permaPos.x}
                                          cy={permaPos.y}
                                          r="9.5"
                                          fill="rgba(22,32,51,0.32)"
                                          stroke="rgba(255,253,248,0.88)"
                                          strokeWidth="1.2"
                                        />
                                        <text
                                          x={permaPos.x}
                                          y={permaPos.y}
                                          fill="#FFFFFF"
                                          fontSize="9"
                                          fontWeight="800"
                                          textAnchor="middle"
                                          dominantBaseline="central"
                                          transform={`rotate(${mid}, ${permaPos.x}, ${permaPos.y})`}
                                        >
                                          {slice.permaCode}
                                        </text>
                                      </g>
                                    );
                                  })}
                                </g>
                              </g>

                              {/* Domo Vítreo de Brilho 3D */}
                              <circle
                                cx="120"
                                cy="120"
                                r="98"
                                fill="url(#showcaseGlossDome)"
                                pointerEvents="none"
                              />

                              {/* Núcleo Central Metálico 3D GIRAR */}
                              <circle
                                cx="120"
                                cy="120"
                                r="27"
                                fill="url(#showcaseBezelGold)"
                                stroke="#8C5D10"
                                strokeWidth="1"
                              />
                              <circle
                                cx="120"
                                cy="120"
                                r="22.5"
                                fill="#162033"
                                stroke="#FFF4C2"
                                strokeWidth="1"
                              />
                              <text
                                x="120"
                                y="120"
                                fill="#FFBD0C"
                                fontSize="9.5"
                                fontWeight="900"
                                letterSpacing="0.1em"
                                textAnchor="middle"
                                dominantBaseline="central"
                              >
                                GIRAR
                              </text>
                            </svg>
                          </div>
                        </div>

                        {/* Narrativa luminosa + CTA de alta conversão */}
                        <div className="relative z-10 flex-1 space-y-2.5 sm:pr-1">
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                            <Sparkles className="w-3 h-3 text-[#FFBD0C]" aria-hidden="true" />
                            Roleta 3D · 5 Dimensões PERMA
                          </span>
                          <p className="font-editorial text-lg sm:text-xl font-bold text-[#162033] dark:text-white leading-snug">
                            Gire e descubra seu presente agora!
                          </p>
                          <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                            Poemas ilustrados em PDF com aula para a família, cartões para
                            professores, descontos em cursos e vídeos TED adaptados ao seu perfil.
                          </p>
                          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#D71765] to-[#F59E0B] text-white text-xs font-extrabold shadow-xs group-hover:translate-x-0.5 transition-transform">
                            <span>Girar Roleta 3D ao vivo</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                      <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#9F1249] dark:text-pink-300">
                        <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Clique na Roleta 3D acima para testar o giro ao vivo</span>
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Infográfico Compacto 4 Passos */}
          <div className="pt-5 border-t border-[#EDE4D2] dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PEDAGOGICAL_ROADMAP_STEPS.map((step) => (
              <div key={step.stepNumber} className="flex items-start gap-3">
                <span
                  className="shrink-0 w-7 h-7 rounded-lg text-white font-mono text-xs font-extrabold flex items-center justify-center shadow-xs"
                  style={{ backgroundColor: step.accentHex }}
                >
                  {step.stepNumber}
                </span>
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-[#162033] dark:text-white leading-snug">
                    {step.title}
                  </p>
                  <p className="text-[11px] text-[#5B6475] dark:text-slate-400 leading-snug">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <PartnerEducationModal
        open={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
        sourcePage="/ciencia-do-bem-estar"
      />
    </section>
  );
}
