interface ProjectBrandStageProps {
  projectId: string;
  index: string;
  shortTagline: string;
  externalDomainLabel?: string;
  variant?: "card" | "modal";
}

export function GameDaFelicidadeLogo({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-center justify-center ${
        compact ? "gap-3.5 sm:gap-4" : "gap-4 sm:gap-5"
      }`}
      aria-label="Logomarca Game da Felicidade — Aprender, Jogar, Florescer"
    >
      {/* Bespoke Minimalist Geometric Solar Joy Prism Emblem */}
      <svg
        viewBox="0 0 72 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? "w-12 h-12 sm:w-14 sm:h-14 shrink-0" : "w-14 h-14 sm:w-16 sm:h-16 shrink-0"}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="gdf-gold-ring" x1="8" y1="8" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE17D" />
            <stop offset="50%" stopColor="#FFBD0C" />
            <stop offset="100%" stopColor="#FEA917" />
          </linearGradient>
          <linearGradient id="gdf-petal-top" x1="36" y1="10" x2="36" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFBD0C" />
            <stop offset="100%" stopColor="#FEA917" />
          </linearGradient>
          <linearGradient id="gdf-petal-right" x1="40" y1="26" x2="62" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00C2CB" />
            <stop offset="100%" stopColor="#4EAD2B" />
          </linearGradient>
          <linearGradient id="gdf-petal-left" x1="10" y1="36" x2="34" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D71765" />
            <stop offset="100%" stopColor="#FEA917" />
          </linearGradient>
        </defs>

        {/* Outer Fine Architectural Orbit */}
        <circle
          cx="36"
          cy="36"
          r="32"
          stroke="url(#gdf-gold-ring)"
          strokeWidth="1.25"
          strokeOpacity="0.55"
        />
        <circle
          cx="36"
          cy="36"
          r="25"
          stroke="#FFFDF9"
          strokeWidth="0.75"
          strokeOpacity="0.18"
          strokeDasharray="2 4"
        />

        {/* 5 Balanced Geometric Flourishing Petals (Minimalist Compass of Joy) */}
        <path
          d="M36 10 C39.5 18.5, 40.2 25.5, 36 31.5 C31.8 25.5, 32.5 18.5, 36 10 Z"
          fill="url(#gdf-petal-top)"
        />
        <path
          d="M60.5 28 C52.2 31.5, 45.8 33.8, 39.8 34.4 C43.8 29.4, 51.2 26.8, 60.5 28 Z"
          fill="url(#gdf-petal-right)"
        />
        <path
          d="M51 57 C45.8 50.8, 41.8 45.5, 38.6 39.8 C44.6 42.6, 48.8 48.8, 51 57 Z"
          fill="#4EAD2B"
        />
        <path
          d="M21 57 C23.2 48.8, 27.4 42.6, 33.4 39.8 C30.2 45.5, 26.2 50.8, 21 57 Z"
          fill="#00C2CB"
        />
        <path
          d="M11.5 28 C20.8 26.8, 28.2 29.4, 32.2 34.4 C26.2 33.8, 19.8 31.5, 11.5 28 Z"
          fill="url(#gdf-petal-left)"
        />

        {/* Minimalist Play Spark Triangle inside Luminous Center */}
        <circle cx="36" cy="36" r="8.5" fill="#0F2438" stroke="url(#gdf-gold-ring)" strokeWidth="1.4" />
        <path d="M34 32.2 L40.2 36 L34 39.8 Z" fill="#FFFDF9" />
      </svg>

      {/* Editorial Wordmark Lockup */}
      <div className="text-left leading-none space-y-1">
        <p className="font-mono text-[9.5px] sm:text-[10px] tracking-[0.22em] uppercase text-[#9EDCE0]">
          Jornada Científica
        </p>
        <p
          className={`font-editorial font-semibold tracking-tight text-[#FFFDF9] ${
            compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-[30px]"
          }`}
        >
          <span>Game da </span>
          <span className="text-[#FFBD0C]">Felicidade</span>
        </p>
        <p className="text-[10.5px] sm:text-[11px] font-medium tracking-[0.06em] text-white/75">
          Aprender · Jogar · Florescer
        </p>
      </div>
    </div>
  );
}

export default function ProjectBrandStage({
  projectId,
  index,
  shortTagline,
  externalDomainLabel,
  variant = "card",
}: ProjectBrandStageProps) {
  const isVitalos = projectId === "vitalos";
  const isModal = variant === "modal";

  if (isVitalos) {
    return (
      <div
        className={`relative overflow-hidden select-none ${
          isModal ? "h-48 sm:h-56" : "aspect-[16/10]"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 36%, #145440 0%, #0B3D2E 56%, #05201D 100%)",
        }}
      >
        {/* Ultra-Subtle Architectural Concentric Rings Echoing VitalOS 4 Lenses */}
        <svg
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
          aria-hidden="true"
        >
          <circle cx="320" cy="195" r="145" fill="none" stroke="#E2B44B" strokeWidth="0.75" strokeOpacity="0.45" />
          <circle cx="320" cy="195" r="215" fill="none" stroke="#8AD3B8" strokeWidth="0.6" strokeOpacity="0.28" />
          <path
            d="M 40 345 C 210 315, 430 375, 600 330"
            fill="none"
            stroke="#E2B44B"
            strokeWidth="0.9"
            strokeOpacity="0.35"
          />
        </svg>

        {/* Top Crisp VitalOS Gold Accent Hairline */}
        <span
          className="absolute top-0 inset-x-0 h-[3px]"
          style={{
            background: "linear-gradient(90deg, #0B3D2E 0%, #D9A438 50%, #0B3D2E 100%)",
          }}
          aria-hidden="true"
        />

        {/* Official Horizontal VitalOS Logo Centered with Museum-Grade Whitespace */}
        <div
          className={`relative z-10 h-full w-full flex flex-col ${
            isModal
              ? "items-start justify-start pt-5 sm:pt-6 px-5 sm:px-7"
              : "items-center justify-center px-8 sm:px-12 pb-10 pt-5"
          }`}
        >
          <img
            src="/assets/brands/vitalos-logo-horizontal-on-dark.png"
            alt="Logomarca Programa VitalOS — Felicidade e Crescimento para Todos"
            referrerPolicy="no-referrer"
            className={`w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025] ${
              isModal ? "max-w-[54%] max-h-[46px] sm:max-h-[52px]" : "max-w-[82%] max-h-[74px] sm:max-h-[86px]"
            }`}
          />
        </div>

        {/* Quiet Editorial Metadata Strip on Card Mode */}
        {!isModal && (
          <div className="absolute inset-x-0 bottom-0 z-10 px-5 sm:px-6 py-3.5 border-t border-white/10 bg-[#05201D]/60 flex items-center justify-between gap-3 text-white">
            <p className="text-[11px] font-medium text-white/85 truncate">
              <span className="font-mono tabular-nums text-[#E5B84B]">{index}.</span>
              <span aria-hidden="true"> · </span>
              <span>{shortTagline}</span>
            </p>
            {externalDomainLabel && (
              <span className="font-mono text-[11px] text-[#A8DFCA] shrink-0 hidden sm:inline">
                {externalDomainLabel}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  // Game da Felicidade — Minimalist Deep Solar-Petrol Canvas + Bespoke Geometric Vector Logo
  return (
    <div
      className={`relative overflow-hidden select-none ${
        isModal ? "h-48 sm:h-56" : "aspect-[16/10]"
      }`}
      style={{
        background:
          "radial-gradient(circle at 50% 34%, #1A3E57 0%, #10263A 56%, #091724 100%)",
      }}
    >
      {/* Subtle Solar Halo Glow Behind the Emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-64 h-40 rounded-full blur-3xl opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(255,189,12,0.55) 0%, rgba(0,194,203,0.28) 55%, transparent 100%)",
        }}
      />

      {/* Delicate Architectural Orbital Lines */}
      <svg
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        aria-hidden="true"
      >
        <circle cx="320" cy="195" r="148" fill="none" stroke="#FFBD0C" strokeWidth="0.75" strokeOpacity="0.4" />
        <circle cx="320" cy="195" r="218" fill="none" stroke="#00C2CB" strokeWidth="0.6" strokeOpacity="0.3" />
        <path
          d="M 35 348 C 200 318, 435 372, 605 326"
          fill="none"
          stroke="#FFBD0C"
          strokeWidth="0.9"
          strokeOpacity="0.35"
        />
      </svg>

      {/* Top Crisp FPT 5-Petal Solar Hairline */}
      <span
        className="absolute top-0 inset-x-0 h-[3px]"
        style={{
          background:
            "linear-gradient(90deg, #D71765 0%, #FEA917 26%, #FFBD0C 50%, #4EAD2B 74%, #00C2CB 100%)",
        }}
        aria-hidden="true"
      />

      {/* Bespoke Minimalist Vector Logo Centered with Generous Whitespace */}
      <div
        className={`relative z-10 h-full w-full flex flex-col transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
          isModal
            ? "items-start justify-start pt-4 sm:pt-5 px-5 sm:px-7"
            : "items-center justify-center px-6 sm:px-10 pb-10 pt-5"
        }`}
      >
        <GameDaFelicidadeLogo compact={isModal} />
      </div>

      {/* Quiet Editorial Metadata Strip on Card Mode */}
      {!isModal && (
        <div className="absolute inset-x-0 bottom-0 z-10 px-5 sm:px-6 py-3.5 border-t border-white/10 bg-[#091724]/60 flex items-center justify-between gap-3 text-white">
          <p className="text-[11px] font-medium text-white/85 truncate">
            <span className="font-mono tabular-nums text-[#FFBD0C]">{index}.</span>
            <span aria-hidden="true"> · </span>
            <span>{shortTagline}</span>
          </p>
          {externalDomainLabel && (
            <span className="font-mono text-[11px] text-[#9EDCE0] shrink-0 hidden sm:inline">
              {externalDomainLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
