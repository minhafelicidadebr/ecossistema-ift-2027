import type { WhiteLabelPalette } from "@/lib/cidade-studio/brandChameleonEngine";

interface LuminousInnovationGridProps {
  palette: WhiteLabelPalette;
  isDark: boolean;
  variant?: "hero" | "section";
}

/**
 * Malha Tecnológica Pulsante (Benchmark Stripe / Linear / Vercel):
 * Linhas ortogonais ultra-finas com feixes luminosos e nós pulsantes discretos
 * calibrados na cor extraída da logomarca, adaptados para Modo Claro (padrão) e Escuro.
 */
export default function LuminousInnovationGrid({
  palette,
  isDark,
  variant = "hero",
}: LuminousInnovationGridProps) {
  const beamColor = isDark ? palette.primaryBright : palette.primary;
  const lineColor = isDark
    ? "rgba(255, 255, 255, 0.05)"
    : "rgba(15, 23, 42, 0.055)";
  const gridSize = variant === "hero" ? "64px 64px" : "56px 56px";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Malha arquitetônica ortogonal */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 1px), linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
          backgroundSize: gridSize,
          maskImage:
            variant === "hero"
              ? "radial-gradient(ellipse 88% 82% at 50% 24%, #000 35%, transparent 100%)"
              : "radial-gradient(ellipse 92% 85% at 50% 50%, #000 30%, transparent 100%)",
          WebkitMaskImage:
            variant === "hero"
              ? "radial-gradient(ellipse 88% 82% at 50% 24%, #000 35%, transparent 100%)"
              : "radial-gradient(ellipse 92% 85% at 50% 50%, #000 30%, transparent 100%)",
        }}
      />

      {/* Halo atmosférico suave calibrado na cor da logomarca */}
      <div
        className={`absolute -top-36 left-1/2 -translate-x-1/2 rounded-full blur-[110px] transition-colors duration-300 ${
          variant === "hero" ? "w-[880px] h-[460px]" : "w-[680px] h-[300px]"
        }`}
        style={{
          opacity: isDark ? 0.85 : 0.42,
          background: `radial-gradient(circle, ${palette.glowRgba} 0%, transparent 72%)`,
        }}
      />

      {/* Feixe luminoso horizontal 1 */}
      <div
        className={`absolute inset-x-0 h-px overflow-hidden ${
          variant === "hero" ? "top-[128px]" : "top-[112px]"
        }`}
      >
        <div
          className="wl-beam-x h-px w-64"
          style={{
            opacity: isDark ? 0.9 : 0.65,
            background: `linear-gradient(90deg, transparent 0%, ${beamColor} 50%, transparent 100%)`,
          }}
        />
      </div>

      {/* Feixe luminoso horizontal 2 */}
      <div
        className={`absolute inset-x-0 h-px overflow-hidden ${
          variant === "hero" ? "top-[384px]" : "bottom-[112px]"
        }`}
      >
        <div
          className="wl-beam-x h-px w-52"
          style={{
            animationDelay: "4.6s",
            opacity: isDark ? 0.8 : 0.55,
            background: `linear-gradient(90deg, transparent 0%, ${palette.accent} 50%, transparent 100%)`,
          }}
        />
      </div>

      {/* Feixes verticais e nós pulsantes tecnológicos nas interseções */}
      <div className="hidden lg:block absolute inset-y-0 left-[192px] w-px overflow-hidden">
        <div
          className="wl-beam-y w-px h-56"
          style={{
            animationDelay: "1.8s",
            opacity: isDark ? 0.85 : 0.55,
            background: `linear-gradient(180deg, transparent 0%, ${beamColor} 50%, transparent 100%)`,
          }}
        />
      </div>

      <div className="hidden lg:block absolute inset-y-0 right-[192px] w-px overflow-hidden">
        <div
          className="wl-beam-y w-px h-48"
          style={{
            animationDelay: "5.8s",
            opacity: isDark ? 0.78 : 0.48,
            background: `linear-gradient(180deg, transparent 0%, ${palette.secondary} 50%, transparent 100%)`,
          }}
        />
      </div>

      {/* Interseções luminosas sutis (pulsos de rede de inovação) */}
      <div
        className="hidden md:block wl-grid-node-pulse absolute top-[125px] left-[189px] w-[7px] h-[7px] rounded-full"
        style={{
          backgroundColor: beamColor,
          boxShadow: `0 0 14px ${beamColor}`,
        }}
      />
      <div
        className="hidden md:block wl-grid-node-pulse absolute top-[381px] right-[189px] w-[7px] h-[7px] rounded-full"
        style={{
          animationDelay: "2.4s",
          backgroundColor: palette.accent,
          boxShadow: `0 0 14px ${palette.accent}`,
        }}
      />
    </div>
  );
}
