import { useId } from "react";

interface FTLabBrandMarkProps {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  className?: string;
}

const ICON_DIM = {
  sm: 36,
  md: 44,
  lg: 54,
} as const;

const WORDMARK_CLASS = {
  sm: "text-xl",
  md: "text-2xl sm:text-[26px]",
  lg: "text-3xl sm:text-[34px]",
} as const;

export default function FTLabBrandMark({
  size = "md",
  showSubtitle = true,
  className = "",
}: FTLabBrandMarkProps) {
  const uid = useId().replace(/:/g, "");
  const dim = ICON_DIM[size];

  return (
    <div
      data-testid="ftlab-brand-mark"
      className={`inline-flex items-center gap-3 select-none ${className}`}
    >
      {/* Bespoke Hexagonal 5-Petal Optical Prism Mark */}
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_6px_14px_rgba(11,110,117,0.18)]"
      >
        <defs>
          <linearGradient id={`${uid}-frame`} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D71765" />
            <stop offset="28%" stopColor="#FEA917" />
            <stop offset="54%" stopColor="#FFBD0C" />
            <stop offset="78%" stopColor="#4EAD2B" />
            <stop offset="100%" stopColor="#00C2CB" />
          </linearGradient>
          <linearGradient id={`${uid}-glass`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#F5F1E8" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id={`${uid}-sun`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE169" />
            <stop offset="65%" stopColor="#FFBD0C" />
            <stop offset="100%" stopColor="#FEA917" />
          </radialGradient>
          <linearGradient id={`${uid}-beam`} x1="16" y1="48" x2="54" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00C2CB" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#00C2CB" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFBD0C" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Outer Hexagonal Prism Facet */}
        <path
          d="M32 3.5L56.5 17.6V46.4L32 60.5L7.5 46.4V17.6L32 3.5Z"
          fill={`url(#${uid}-glass)`}
          stroke={`url(#${uid}-frame)`}
          strokeWidth="2.4"
        />

        {/* Inner Optical Refraction Plane */}
        <path
          d="M32 9.5L51.2 20.6V43.4L32 54.5L12.8 43.4V20.6L32 9.5Z"
          stroke={`url(#${uid}-beam)`}
          strokeWidth="1"
          strokeDasharray="2.5 2.5"
        />

        {/* Diagonal Prism Light Ray */}
        <path
          d="M15 44L49 20"
          stroke={`url(#${uid}-beam)`}
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* 5 Signature FPT Refraction Petals Orbiting the Solar Core */}
        {/* Magenta — Top Left */}
        <path
          d="M27 25.5C22.2 19.8 18.6 18.6 17.8 20.6C17.1 22.5 20.8 26.2 26 27.6Z"
          fill="#D71765"
        />
        {/* Cyan — Top Right */}
        <path
          d="M37 25.5C41.8 19.8 45.4 18.6 46.2 20.6C46.9 22.5 43.2 26.2 38 27.6Z"
          fill="#00C2CB"
        />
        {/* Sun — Bottom Left */}
        <path
          d="M27.4 37.8C22.2 41.2 18.4 43.4 19.8 45.1C21.2 46.7 25.6 43.4 29 39.2Z"
          fill="#FFBD0C"
        />
        {/* Green — Bottom Right */}
        <path
          d="M36.6 37.8C41.8 41.2 45.6 43.4 44.2 45.1C42.8 46.7 38.4 43.4 35 39.2Z"
          fill="#4EAD2B"
        />
        {/* Amber — Zenith Lab Spark */}
        <path
          d="M32 14.5C30.4 14.5 29.7 19.5 32 24.4C34.3 19.5 33.6 14.5 32 14.5Z"
          fill="#FEA917"
        />

        {/* Central Solar Core */}
        <circle cx="32" cy="32" r="5.6" fill={`url(#${uid}-sun)`} />
        <circle cx="30.2" cy="30.2" r="1.6" fill="#FFFFFF" fillOpacity="0.82" />

        {/* Orbital Lab Node Accent */}
        <circle cx="48.5" cy="19.5" r="2.1" fill="#00C2CB" />
      </svg>

      {/* Clean Architectural Typographic Lockup */}
      <div className="leading-none">
        <div className="flex items-baseline gap-0.5">
          <span
            className={`font-editorial font-bold tracking-tight text-[#162033] dark:text-white ${WORDMARK_CLASS[size]}`}
          >
            FT
          </span>
          <span
            className={`font-ui font-extrabold tracking-tight bg-clip-text text-transparent ${WORDMARK_CLASS[size]}`}
            style={{
              backgroundImage:
                "linear-gradient(120deg, #0B6E75 0%, #00C2CB 52%, #4EAD2B 100%)",
            }}
          >
            Lab
          </span>
          <span
            className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-[#FFBD0C] self-center"
            aria-hidden="true"
          />
        </div>
        {showSubtitle && (
          <p className="mt-1 text-[11px] sm:text-xs font-medium tracking-wide text-[#4A5568] dark:text-slate-300">
            Laboratório de Inovação Social
          </p>
        )}
      </div>
    </div>
  );
}
