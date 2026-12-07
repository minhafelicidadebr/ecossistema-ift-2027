import { motion, useReducedMotion } from "framer-motion";

interface HeroAmbientPrismBackdropProps {
  /** Use "hero" for the warm daylight landing hero or "cinema" for subtle lines over the dark-scrim institutional banner */
  variant?: "hero" | "cinema";
}

export default function HeroAmbientPrismBackdrop({
  variant = "hero",
}: HeroAmbientPrismBackdropProps) {
  const shouldReduceMotion = useReducedMotion();

  if (variant === "cinema") {
    return (
      <svg
        viewBox="0 0 1440 460"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <defs>
          <pattern
            id="fpt-cinema-grid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="0.7"
            />
          </pattern>
          <radialGradient id="fpt-cinema-grid-mask" cx="76%" cy="35%" r="58%">
            <stop offset="0%" stopColor="white" stopOpacity="0.85" />
            <stop offset="55%" stopColor="white" stopOpacity="0.24" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="fpt-cinema-mask">
            <rect width="1440" height="460" fill="url(#fpt-cinema-grid-mask)" />
          </mask>
          <linearGradient id="fpt-cinema-line-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFBD0C" stopOpacity="0" />
            <stop offset="28%" stopColor="#FFBD0C" stopOpacity="0.72" />
            <stop offset="65%" stopColor="#00C2CB" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#00C2CB" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="fpt-cinema-line-2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D71765" stopOpacity="0" />
            <stop offset="35%" stopColor="#FEA917" stopOpacity="0.62" />
            <stop offset="72%" stopColor="#4EAD2B" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#00C2CB" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect
          width="1440"
          height="460"
          fill="url(#fpt-cinema-grid)"
          mask="url(#fpt-cinema-mask)"
          opacity="0.45"
        />

        <motion.g
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, -7, 0], x: [0, 10, 0], opacity: [0.55, 0.85, 0.55] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          style={{ willChange: "transform, opacity" }}
        >
          <path
            d="M -40 365 C 280 285, 580 410, 960 220 C 1150 125, 1300 155, 1490 95"
            fill="none"
            stroke="url(#fpt-cinema-line-1)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.g>

        <motion.g
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, 6, 0], x: [0, -12, 0], opacity: [0.42, 0.72, 0.42] }
          }
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          style={{ willChange: "transform, opacity" }}
        >
          <path
            d="M -20 405 C 340 330, 640 435, 1040 265 C 1200 198, 1330 218, 1480 165"
            fill="none"
            stroke="url(#fpt-cinema-line-2)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* 1. Soft Luminous Solar Aura (Warm Prism FPT 5-Petal Palette) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 56% 50% at 10% 12%, rgba(255, 189, 12, 0.13), transparent 64%), radial-gradient(ellipse 50% 48% at 90% 16%, rgba(0, 194, 203, 0.10), transparent 60%), radial-gradient(ellipse 46% 42% at 62% 92%, rgba(78, 173, 43, 0.07), transparent 62%), radial-gradient(ellipse 42% 38% at 28% 88%, rgba(215, 23, 101, 0.06), transparent 60%)",
        }}
      />

      {/* 2. Subtle Animated Prismatic Flow Lines & Hairline Architectural Grid */}
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <pattern
            id="fpt-hero-ambient-grid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="rgba(22, 32, 51, 0.045)"
              strokeWidth="0.8"
            />
          </pattern>

          <radialGradient id="fpt-hero-grid-fade" cx="62%" cy="42%" r="60%">
            <stop offset="0%" stopColor="white" stopOpacity="0.9" />
            <stop offset="62%" stopColor="white" stopOpacity="0.28" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <mask id="fpt-hero-grid-mask">
            <rect width="1440" height="760" fill="url(#fpt-hero-grid-fade)" />
          </mask>

          {/* 4 Signature FPT 5-Petal Flowing Ribbon Gradients */}
          <linearGradient id="fpt-flow-sun-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFBD0C" stopOpacity="0" />
            <stop offset="22%" stopColor="#FFBD0C" stopOpacity="0.48" />
            <stop offset="56%" stopColor="#00C2CB" stopOpacity="0.44" />
            <stop offset="86%" stopColor="#4EAD2B" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#00C2CB" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="fpt-flow-magenta-amber" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D71765" stopOpacity="0" />
            <stop offset="24%" stopColor="#D71765" stopOpacity="0.32" />
            <stop offset="58%" stopColor="#FEA917" stopOpacity="0.46" />
            <stop offset="84%" stopColor="#FFBD0C" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#FEA917" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="fpt-flow-green-cyan" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00C2CB" stopOpacity="0" />
            <stop offset="30%" stopColor="#00C2CB" stopOpacity="0.36" />
            <stop offset="68%" stopColor="#4EAD2B" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFBD0C" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="fpt-flow-prism-fine" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FEA917" stopOpacity="0" />
            <stop offset="26%" stopColor="#D71765" stopOpacity="0.24" />
            <stop offset="54%" stopColor="#FFBD0C" stopOpacity="0.38" />
            <stop offset="80%" stopColor="#00C2CB" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#4EAD2B" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect
          width="1440"
          height="760"
          fill="url(#fpt-hero-ambient-grid)"
          mask="url(#fpt-hero-grid-mask)"
        />

        {/* Ribbon 1 — Upper Sun-to-Cyan Wave */}
        <motion.g
          animate={
            shouldReduceMotion
              ? undefined
              : { x: [0, 22, 0], y: [0, -10, 0], opacity: [0.68, 0.96, 0.68] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          style={{ willChange: "transform, opacity" }}
        >
          <path
            d="M -80 148 C 210 56, 485 246, 820 128 C 1065 42, 1255 152, 1520 74"
            fill="none"
            stroke="url(#fpt-flow-sun-cyan)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Ribbon 2 — Parallel Magenta-to-Amber Harmony Curve */}
        <motion.g
          animate={
            shouldReduceMotion
              ? undefined
              : { x: [0, -24, 0], y: [0, 12, 0], opacity: [0.58, 0.88, 0.58] }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          style={{ willChange: "transform, opacity" }}
        >
          <path
            d="M -60 214 C 240 128, 520 318, 860 186 C 1105 92, 1295 206, 1510 132"
            fill="none"
            stroke="url(#fpt-flow-magenta-amber)"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Ribbon 3 — Lower Sweeping Green-to-Cyan Arc */}
        <motion.g
          animate={
            shouldReduceMotion
              ? undefined
              : { x: [0, 18, 0], y: [0, -9, 0], opacity: [0.55, 0.85, 0.55] }
          }
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          style={{ willChange: "transform, opacity" }}
        >
          <path
            d="M -70 612 C 260 518, 560 688, 910 554 C 1130 470, 1300 564, 1520 486"
            fill="none"
            stroke="url(#fpt-flow-green-cyan)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Ribbon 4 — Fine Luminous Counter-Wave */}
        <motion.g
          animate={
            shouldReduceMotion
              ? undefined
              : { x: [0, -16, 0], y: [0, 8, 0], opacity: [0.46, 0.78, 0.46] }
          }
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          style={{ willChange: "transform, opacity" }}
        >
          <path
            d="M -50 658 C 295 574, 600 726, 960 604 C 1175 530, 1320 612, 1510 546"
            fill="none"
            stroke="url(#fpt-flow-prism-fine)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>

      {/* 3. Editorial Legibility Shield Behind Left Headline Column */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          background:
            "radial-gradient(ellipse 46% 58% at 24% 46%, rgba(250, 249, 245, 0.84) 0%, rgba(250, 249, 245, 0.42) 58%, transparent 100%)",
        }}
      />
      <div
        className="hidden dark:block absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 58% at 24% 46%, rgba(17, 22, 34, 0.84) 0%, rgba(17, 22, 34, 0.42) 58%, transparent 100%)",
        }}
      />
    </div>
  );
}
