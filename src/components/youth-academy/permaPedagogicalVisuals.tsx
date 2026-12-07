import type { PermaDimension } from "@/lib/perma-assessment";
import { PILLAR_PEDAGOGICAL_PROFILES } from "./permaPedagogicalProfiles";

export function PillarPedagogicalGlyph({
  pillar,
  className = "w-9 h-9",
}: {
  pillar: PermaDimension;
  className?: string;
}) {
  const color = PILLAR_PEDAGOGICAL_PROFILES[pillar].accentHex;

  switch (pillar) {
    case "P":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="8" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.14" />
          <path
            d="M20 4v5M20 31v5M4 20h5M31 20h5M8.7 8.7l3.5 3.5M27.8 27.8l3.5 3.5M31.3 8.7l-3.5 3.5M12.2 27.8l-3.5 3.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "E":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="14" stroke={color} strokeWidth="1.75" strokeDasharray="4 3" />
          <circle cx="20" cy="20" r="8.5" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.12" />
          <circle cx="20" cy="20" r="3" fill={color} />
        </svg>
      );
    case "R":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="15" cy="20" r="9" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.12" />
          <circle cx="25" cy="20" r="9" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.12" />
        </svg>
      );
    case "M":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="14" stroke={color} strokeWidth="1.75" />
          <path
            d="M25.5 14.5l-3.2 8.2-7.8 2.8 3.2-8.2 7.8-2.8z"
            stroke={color}
            strokeWidth="2"
            fill={color}
            fillOpacity="0.18"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "A":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 29h24M11 29v-7h5v7M18 29V17h5v12M25 29V11h5v18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M10 17l7-5 5 3 8-7" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "V":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 33C12 29 9 21 11 11c8-2 16 1 20 9-2 7-6 11-11 13z"
            stroke={color}
            strokeWidth="2"
            fill={color}
            fillOpacity="0.14"
            strokeLinejoin="round"
          />
          <path d="M13 27c4-4 8-8 14-12" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
