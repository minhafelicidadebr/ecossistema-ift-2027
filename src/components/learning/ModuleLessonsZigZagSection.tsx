import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock, Play, Sparkles, Subtitles } from "lucide-react";
import type { VideoLesson } from "@/data/courseData";
import { getLessonVisualMeta } from "@/data/moduleLessonsVisualConfig";

const LIVE_BARS = [
  { color: "#00C2CB", minH: 5, maxH: 15, dur: 0.5 },
  { color: "#4EAD2B", minH: 6, maxH: 17, dur: 0.42 },
  { color: "#FFBD0C", minH: 5, maxH: 16, dur: 0.58 },
  { color: "#FEA917", minH: 6, maxH: 14, dur: 0.46 },
  { color: "#D71765", minH: 5, maxH: 16, dur: 0.52 },
] as const;

interface ModuleLessonsZigZagSectionProps {
  videos: VideoLesson[];
  moduleDuration: string;
  activeVideoId: string | null;
  showVideoPanel: boolean;
  watchedVideoIds: string[];
  fallbackHeroImage: string;
  fallbackHeroAlt: string;
  moduleAccentHex: string;
  moduleBadgeClass: string;
  onSelectVideo: (video: VideoLesson) => void;
}

export default function ModuleLessonsZigZagSection({
  videos,
  moduleDuration,
  activeVideoId,
  showVideoPanel,
  watchedVideoIds,
  fallbackHeroImage,
  fallbackHeroAlt,
  moduleAccentHex,
  moduleBadgeClass,
  onSelectVideo,
}: ModuleLessonsZigZagSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const watchedCount = videos.filter((v) => watchedVideoIds.includes(v.id)).length;
  const progressPercent = videos.length > 0 ? Math.round((watchedCount / videos.length) * 100) : 0;

  return (
    <section id="trilha-aulas" aria-labelledby="videos-heading" className="space-y-7 scroll-mt-24">
      {/* Section Header + Live Progress Meter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2">
            <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
              <span className="w-[3px] h-1.5 rounded-full bg-[#00C2CB]" />
              <span className="w-[3px] h-2 rounded-full bg-[#4EAD2B]" />
              <span className="w-[3px] h-2.5 rounded-full bg-[#FFBD0C]" />
              <span className="w-[3px] h-3 rounded-full bg-[#D71765]" />
            </span>
            <p className={`font-mono text-xs font-bold uppercase tracking-[0.14em] ${moduleBadgeClass}`}>
              01 · Trilha Audiovisual Comentada
            </p>
          </div>
          <h2
            id="videos-heading"
            className="font-editorial text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-[#162033] dark:text-white leading-tight"
          >
            Aulas em Vídeo do Módulo
          </h2>
          <p className="text-sm text-[#475569] dark:text-slate-300 max-w-2xl">
            Escolha sua próxima aula abaixo — cada episódio combina ciência real de Yale, legendas
            em português e um gancho prático para aplicar ainda hoje.
          </p>
        </div>

        {/* Clean Compact Progress Telemetry */}
        <div className="rounded-2xl bg-white dark:bg-[#161F31] border border-[#E6DFD2] dark:border-[#263147] px-4 py-3 shadow-xs min-w-[230px] shrink-0">
          <div className="flex items-center justify-between gap-3 text-xs font-mono tabular-nums">
            <span className="font-bold text-[#162033] dark:text-white">
              {videos.length} aulas · {moduleDuration}
            </span>
            <span className="font-bold text-[#0B6E75] dark:text-[#2DD4BF]">
              {watchedCount}/{videos.length}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-[#EFE9DC] dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.max(8, progressPercent)}%`,
                background:
                  "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 35%, #FFBD0C 70%, #D71765 100%)",
              }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-[#5B6475] dark:text-slate-400">
            Legendas em português · Player integrado
          </p>
        </div>
      </div>

      {/* Alternating Zig-Zag Solar Prism Cinema Cards */}
      <div className="space-y-5">
        {videos.map((video, idx) => {
          const isEven = idx % 2 === 1; // Odd (1,3,5,7): Photo Left | Even (2,4,6): Photo Right
          const isPlaying = activeVideoId === video.youtubeId && showVideoPanel;
          const isWatched = watchedVideoIds.includes(video.id);
          const visual = getLessonVisualMeta(
            video.id,
            fallbackHeroImage,
            fallbackHeroAlt,
            moduleAccentHex,
            video.order,
          );

          return (
            <motion.article
              key={video.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.42, delay: Math.min(idx * 0.04, 0.2) }}
              className="group relative"
            >
              {/* Outer Radiant Prism Rim — always visible softly, illuminates vividly on hover or active */}
              <div
                className={`rounded-[26px] p-[1.5px] transition-all duration-300 ${
                  isPlaying
                    ? "shadow-[0_22px_50px_-18px_rgba(194,65,12,0.28),0_10px_28px_-12px_rgba(11,110,117,0.22)]"
                    : "shadow-[0_12px_32px_-16px_rgba(22,32,51,0.14)] hover:shadow-[0_22px_50px_-18px_rgba(11,110,117,0.22),0_10px_24px_-12px_rgba(255,189,12,0.24)]"
                }`}
                style={{
                  background: isPlaying
                    ? "linear-gradient(135deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)"
                    : "linear-gradient(135deg, rgba(0,194,203,0.45) 0%, rgba(78,173,43,0.35) 28%, rgba(255,189,12,0.48) 54%, rgba(254,169,23,0.42) 78%, rgba(215,23,101,0.45) 100%)",
                }}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectVideo(video)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectVideo(video);
                    }
                  }}
                  aria-label={`Assistir Aula 0${video.order}: ${video.titlePt}`}
                  className={`relative rounded-[24.5px] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] ${visual.surfaceTintClass}`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* ─── CINEMATIC PHOTOGRAPH PANEL (Alternates Left/Right on Desktop, Always Top on Mobile) ─── */}
                    <div
                      className={`lg:col-span-5 relative overflow-hidden bg-[#162033] aspect-[16/10] lg:aspect-auto lg:min-h-[258px] order-1 ${
                        isEven ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <img
                        src={visual.image}
                        alt={visual.imageAlt}
                        loading={idx < 2 ? "eager" : "lazy"}
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Subtle Diagonal Solar Prism Sheen on Hover */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 opacity-0 group-hover:opacity-100 group-hover:translate-x-[340%] transition-all duration-1000 ease-out"
                        style={{
                          background:
                            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.42) 50%, transparent 100%)",
                        }}
                      />

                      {/* Explicit Bottom Contrast Feather (Tailwind v3 safe) */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(to top, rgba(16,24,40,0.72) 0%, rgba(16,24,40,0.16) 45%, rgba(16,24,40,0.18) 100%)",
                        }}
                      />

                      {/* Top Corner Frosted Badges: Lesson Number + Theme Tag */}
                      <div className="absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#162033] text-[11px] font-mono font-extrabold tracking-wide shadow-sm">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: visual.accentHex }}
                            aria-hidden="true"
                          />
                          <span>AULA 0{video.order}</span>
                        </span>

                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/65 text-white text-[10px] font-bold uppercase tracking-[0.1em] backdrop-blur-sm border border-white/20">
                          {visual.themeTag}
                        </span>
                      </div>

                      {/* Center Signature White Circular Play Trigger (or Live Playing Equalizer) */}
                      <div className="absolute inset-0 z-10 flex items-center justify-center">
                        {isPlaying ? (
                          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/95 text-[#162033] shadow-xl">
                            <span className="inline-flex items-end gap-[3px] h-4" aria-hidden="true">
                              {LIVE_BARS.map((bar, bIdx) => (
                                <motion.span
                                  key={bIdx}
                                  className="w-[3px] rounded-full"
                                  style={{ backgroundColor: bar.color }}
                                  animate={
                                    !shouldReduceMotion
                                      ? { height: [bar.minH, bar.maxH, bar.minH + 2] }
                                      : { height: bar.maxH - 4 }
                                  }
                                  transition={{
                                    duration: bar.dur,
                                    repeat: Infinity,
                                    repeatType: "reverse",
                                    ease: "easeInOut",
                                  }}
                                />
                              ))}
                            </span>
                            <span className="text-xs font-extrabold uppercase tracking-wider">
                              No ar agora
                            </span>
                          </div>
                        ) : (
                          <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/95 group-hover:bg-white group-hover:scale-110 text-[#162033] flex items-center justify-center shadow-[0_12px_32px_rgba(16,24,40,0.38)] transition-all duration-300">
                            <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                          </span>
                        )}
                      </div>

                      {/* Bottom Overlay Duration Pill */}
                      <div className="absolute inset-x-3.5 bottom-3 z-10 flex items-center justify-between gap-2 text-white">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/95 drop-shadow-sm">
                          <Subtitles className="w-3.5 h-3.5 text-[#FFBD0C]" aria-hidden="true" />
                          <span>Legendas PT-BR</span>
                        </span>
                        {video.duration && (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-black/55 backdrop-blur-sm">
                            <Clock className="w-3 h-3 text-[#FFBD0C]" aria-hidden="true" />
                            <span>{video.duration}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* ─── EDITORIAL CONTENT & MAGNETIC CONVERSION PANEL ─── */}
                    <div
                      className={`lg:col-span-7 p-6 sm:p-7 lg:p-8 flex flex-col justify-between gap-5 order-2 ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="space-y-3.5">
                        {/* Kicker Row: Frequency Equalizer + Episode Tag + Watched Status */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-2">
                            <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
                              <span className="w-[3px] h-1.5 rounded-full bg-[#00C2CB]" />
                              <span className="w-[3px] h-2 rounded-full bg-[#4EAD2B]" />
                              <span className="w-[3px] h-2.5 rounded-full bg-[#FFBD0C]" />
                              <span className="w-[3px] h-3 rounded-full bg-[#D71765]" />
                            </span>
                            <span
                              className="font-mono text-[11px] font-extrabold uppercase tracking-[0.14em]"
                              style={{ color: visual.accentHex }}
                            >
                              Episódio 0{video.order} · {visual.themeTag}
                            </span>
                          </div>

                          {isWatched && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#047857] dark:text-[#6EE7B7]">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Aberta nesta sessão</span>
                            </span>
                          )}
                        </div>

                        {/* Lesson Title */}
                        <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#162033] dark:text-white leading-snug group-hover:text-[#0B6E75] dark:group-hover:text-[#5EEAD4] transition-colors [text-wrap:balance]">
                          {video.titlePt}
                        </h3>

                        {/* Curiosity Hook Callout — Spark immediate desire to watch */}
                        <div
                          className="rounded-xl bg-white/85 dark:bg-white/5 border border-[#ECE4D4] dark:border-white/10 px-3.5 py-2.5 flex items-start gap-2.5"
                          style={{ borderLeftWidth: "3px", borderLeftColor: visual.accentHex }}
                        >
                          <Sparkles
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: visual.accentHex }}
                            aria-hidden="true"
                          />
                          <p className="text-xs sm:text-[13px] font-semibold text-[#1E293B] dark:text-slate-100 leading-relaxed">
                            {visual.whyWatchHook}
                          </p>
                        </div>

                        {/* Clear Pedagogical Summary */}
                        <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                          {video.summary}
                        </p>
                      </div>

                      {/* Bottom Action Rail */}
                      <div className="pt-4 border-t border-[#EAE2D3] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs font-mono text-[#5B6475] dark:text-slate-400">
                          {video.duration && <span>{video.duration}</span>}
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                            +15 XP ao assistir
                          </span>
                        </div>

                        <span
                          className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm ${
                            isPlaying
                              ? "text-white"
                              : "bg-[#162033] group-hover:bg-[#0B6E75] dark:bg-[#FFBD0C] dark:text-[#162033] dark:group-hover:bg-[#F5B000] text-white"
                          }`}
                          style={isPlaying ? { backgroundColor: visual.accentHex } : undefined}
                        >
                          <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          <span>
                            {isPlaying ? "Assistindo agora" : `Assistir Aula 0${video.order}`}
                          </span>
                          <ArrowRight
                            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
