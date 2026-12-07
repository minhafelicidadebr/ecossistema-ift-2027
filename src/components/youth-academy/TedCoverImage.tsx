import { useEffect, useState } from "react";
import { CheckCircle2, Film, Play } from "lucide-react";
import type { TedPermaTalk } from "@/data/tedPermaCatalog";

interface TedCoverImageProps {
  talk: TedPermaTalk;
  accentHex: string;
  isSelected?: boolean;
  isCompleted?: boolean;
  size?: "card" | "compact" | "poster";
  priority?: boolean;
}

function getSpeakerInitials(speaker: string): string {
  return speaker
    .split(/\s+/)
    .filter((part) => part.length > 1 && !/^(dr\.|sir|prof\.|de|da|do|van|von)$/i.test(part))
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function TedCoverImage({
  talk,
  accentHex,
  isSelected = false,
  isCompleted = false,
  size = "card",
  priority = false,
}: TedCoverImageProps) {
  const [sourceIndex, setSourceIndex] = useState<0 | 1 | 2>(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setSourceIndex(0);
    setLoaded(false);
  }, [talk.id, talk.thumbnailUrl]);

  const activeSrc =
    sourceIndex === 0
      ? talk.thumbnailUrl
      : sourceIndex === 1 && talk.fallbackThumbnailUrl && talk.fallbackThumbnailUrl !== talk.thumbnailUrl
        ? talk.fallbackThumbnailUrl
        : null;

  const handleImageError = () => {
    if (
      sourceIndex === 0 &&
      talk.fallbackThumbnailUrl &&
      talk.fallbackThumbnailUrl !== talk.thumbnailUrl
    ) {
      setSourceIndex(1);
    } else {
      setSourceIndex(2);
    }
  };

  const initials = getSpeakerInitials(talk.speaker);

  if (size === "compact") {
    return (
      <div
        className="relative w-24 sm:w-28 aspect-video rounded-lg overflow-hidden shrink-0 bg-slate-900 border border-border/70"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 20%, ${accentHex}45, #0f172a 75%)`,
        }}
      >
        {activeSrc ? (
          <img
            src={activeSrc}
            alt={`Capa da palestra ${talk.titlePt} por ${talk.speaker}`}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={handleImageError}
            className={`w-full h-full object-cover object-[50%_20%] transition-all duration-300 motion-reduce:transform-none group-hover:scale-105 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/85 font-editorial text-sm font-semibold">
            {initials}
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <span
            className={`w-7 h-7 rounded-full flex items-center justify-center border transition-transform duration-200 motion-reduce:transform-none group-hover:scale-105 ${
              isCompleted
                ? "bg-emerald-600/90 border-emerald-300/60 text-white"
                : "bg-black/60 border-white/35 text-white group-hover:bg-[#D96B16] group-hover:border-white/60"
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3 h-3 fill-current ml-0.5" />
            )}
          </span>
        </span>
      </div>
    );
  }

  if (size === "poster") {
    return (
      <div
        className="relative w-full h-full bg-slate-950 overflow-hidden"
        style={{
          backgroundImage: `radial-gradient(circle at 30% 25%, ${accentHex}50, #090d16 78%)`,
        }}
      >
        {activeSrc ? (
          <img
            src={activeSrc}
            alt={`Capa oficial de ${talk.titlePt} — ${talk.speaker}`}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={handleImageError}
            className={`w-full h-full object-cover object-[50%_22%] transition-opacity duration-300 ${
              loaded ? "opacity-55" : "opacity-0"
            }`}
          />
        ) : null}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/30"
        />
      </div>
    );
  }

  // Default: size === "card" (Editorial Cinema 16:9 Card Cover)
  return (
    <div
      className="relative w-full aspect-video overflow-hidden bg-slate-950 shrink-0"
      style={{
        backgroundImage: `radial-gradient(circle at 22% 18%, ${accentHex}4d, #0f172a 76%)`,
      }}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt={`Capa da palestra ${talk.code}: ${talk.titlePt} por ${talk.speaker}`}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={handleImageError}
          className={`w-full h-full object-cover object-[50%_20%] transition-all duration-300 ease-out motion-reduce:transform-none group-hover:scale-[1.03] ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 text-white/90 px-4 text-center">
          <span
            className="w-11 h-11 rounded-full flex items-center justify-center font-editorial text-base font-semibold border border-white/25"
            style={{ backgroundColor: `${accentHex}55` }}
          >
            {initials || <Film className="w-5 h-5" aria-hidden="true" />}
          </span>
          <span className="font-mono text-[11px] text-white/75">{talk.speaker}</span>
        </div>
      )}

      {/* Measured contrast scrim strictly on lower photo edge for WCAG AA legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none"
      />

      {/* Active / Completed quiet top-right state indicator */}
      {isCompleted ? (
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-950/85 backdrop-blur-sm border border-emerald-400/35 text-[11px] font-medium text-emerald-200">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" aria-hidden="true" />
          <span>Concluída</span>
        </span>
      ) : isSelected ? (
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-sm border border-[#F59E0B]/50 text-[11px] font-medium text-amber-200">
          <Play className="w-3 h-3 fill-current text-[#F59E0B]" aria-hidden="true" />
          <span>Em reprodução</span>
        </span>
      ) : null}

      {/* Centered Cinema Play Affordance */}
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <span
          className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-200 motion-reduce:transform-none ${
            isSelected
              ? "bg-[#D96B16] border-white/75 text-white scale-100 shadow-lg"
              : "bg-black/55 backdrop-blur-[2px] border-white/35 text-white/95 opacity-85 group-hover:opacity-100 group-hover:scale-105 group-hover:bg-[#D96B16] group-hover:border-white/75 shadow-md"
          }`}
        >
          <Play className="w-4 h-4 fill-current ml-0.5" />
        </span>
      </span>

      {/* Unboxed editorial metadata along bottom scrim (Zero-Pill Discipline) */}
      <div className="absolute inset-x-3.5 bottom-2.5 flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-white/95 pointer-events-none">
        <span className="font-semibold tracking-tight drop-shadow-xs">
          {talk.code} · Lote {talk.lote}
        </span>
        <span className="text-white/85 drop-shadow-xs">
          {talk.videoProvider === "youtube" ? `TEDx · ${talk.year}` : `TED · ${talk.year}`}
        </span>
      </div>
    </div>
  );
}
