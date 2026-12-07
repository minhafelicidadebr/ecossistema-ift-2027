import type { AiToolId } from "@/lib/estudio-educador/educatorPromptEngine";
import { AI_TOOL_BRAND_META } from "@/lib/estudio-educador/aiToolBrandMeta";

function BrandGlyphSvg({
  toolId,
  className = "w-6 h-6",
}: {
  toolId: AiToolId;
  className?: string;
}) {
  switch (toolId) {
    case "notebooklm":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 22C7 14.8 11.2 10 16.5 10C21.8 10 25 14.4 25 22"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M11 22C11 17.5 13.4 14.5 16.5 14.5C19.6 14.5 21.5 17.5 21.5 22"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="16.5" cy="21" r="2.2" fill="currentColor" />
        </svg>
      );
    case "gemini":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 4C16.8 11.4 20.6 15.2 28 16C20.6 16.8 16.8 20.6 16 28C15.2 20.6 11.4 16.8 4 16C11.4 15.2 15.2 11.4 16 4Z"
            fill="currentColor"
          />
        </svg>
      );
    case "gamma":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="7" width="14" height="10" rx="2.5" stroke="currentColor" strokeWidth="2.4" />
          <rect x="13" y="15" width="14" height="10" rx="2.5" fill="currentColor" fillOpacity="0.9" />
        </svg>
      );
    case "napkin":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="9" cy="10" r="3" fill="currentColor" />
          <circle cx="23" cy="10" r="3" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="16" cy="23" r="3" fill="currentColor" />
          <path
            d="M11.6 11.5L14.5 20.2M20.4 11.5L17.5 20.2M12 10H20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "canva":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2.4" />
          <path
            d="M20.2 12.2C19.1 10.9 17.6 10.3 15.9 10.3C12.7 10.3 10.6 12.8 10.6 16C10.6 19.2 12.7 21.7 16 21.7C17.8 21.7 19.3 20.9 20.4 19.4"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "imagen_whisk":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="7" width="22" height="18" rx="3.5" stroke="currentColor" strokeWidth="2.3" />
          <circle cx="12" cy="13.5" r="2.2" fill="currentColor" />
          <path
            d="M7.5 22.5L14 16.5L18.5 20.5L21.5 17.5L25 22.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "perplexity":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 5V27M7 11L16 16L25 11M7 21L16 16L25 21M9 7H23V25H9V7Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "elevenlabs":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="10.5" y="7" width="3.8" height="18" rx="1.9" fill="currentColor" />
          <rect x="17.7" y="7" width="3.8" height="18" rx="1.9" fill="currentColor" />
        </svg>
      );
    case "suno":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="6" fill="currentColor" />
          <path
            d="M16 4V7M16 25V28M4 16H7M25 16H28M7.5 7.5L9.8 9.8M22.2 22.2L24.5 24.5M24.5 7.5L22.2 9.8M9.8 22.2L7.5 24.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "mentimeter":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="16" width="5" height="10" rx="1.5" fill="currentColor" />
          <rect x="13.5" y="9" width="5" height="17" rx="1.5" fill="currentColor" />
          <rect x="21" y="13" width="5" height="13" rx="1.5" fill="currentColor" />
        </svg>
      );
  }
}

export function AiToolBrandIcon({
  toolId,
  size = "md",
}: {
  toolId: AiToolId;
  size?: "sm" | "md" | "lg";
}) {
  const meta = AI_TOOL_BRAND_META[toolId];
  const sizeClass =
    size === "sm"
      ? "w-8 h-8 rounded-lg"
      : size === "lg"
        ? "w-12 h-12 rounded-2xl"
        : "w-10 h-10 rounded-xl";
  const glyphSize = size === "sm" ? "w-4 h-4" : size === "lg" ? "w-6 h-6" : "w-5 h-5";

  return (
    <span
      className={`${sizeClass} bg-gradient-to-br ${meta.gradient} text-white inline-flex items-center justify-center shrink-0 shadow-sm`}
      aria-hidden="true"
    >
      <BrandGlyphSvg toolId={toolId} className={glyphSize} />
    </span>
  );
}

export function AiToolBrandBanner({
  toolId,
  rank,
  compact = false,
}: {
  toolId: AiToolId;
  rank: number;
  compact?: boolean;
}) {
  const meta = AI_TOOL_BRAND_META[toolId];
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${meta.gradient} text-white ${
        compact ? "px-4 py-3.5" : "px-5 py-4"
      }`}
    >
      <div
        className="absolute -right-4 -bottom-4 opacity-15 pointer-events-none select-none"
        aria-hidden="true"
      >
        <BrandGlyphSvg toolId={toolId} className="w-24 h-24" />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shrink-0">
            <BrandGlyphSvg toolId={toolId} className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85">
              <span className="font-mono tabular-nums">{String(rank).padStart(2, "0")}</span>
              <span>·</span>
              <span className="truncate">{meta.company}</span>
            </div>
            <p className="font-editorial text-base sm:text-lg font-bold leading-tight truncate">
              {meta.shortName}
            </p>
          </div>
        </div>

        <span className="shrink-0 px-2.5 py-1 rounded-lg bg-black/25 backdrop-blur-sm text-[10px] font-semibold text-white">
          {meta.badgeText}
        </span>
      </div>
    </div>
  );
}
