import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Compass, Film, FlaskConical, Sparkles, Trophy, Wrench } from "lucide-react";
import {
  getInteractiveArticleById,
  getModuleNarrativeBrief,
} from "@/lib/youth-academy/interactiveArticlesData";
import {
  getModuleAcademyArsenal,
  getPracticalToolById,
} from "@/lib/youth-academy/academyEcosystemEngine";
import { getPermaHubByPillar } from "@/lib/youth-academy/permaHubsData";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";
import YouthGamificationSuite from "./YouthGamificationSuite";

import permaStudioImg from "@/assets/images/youth_perma_studio_hero_1795871009770.jpg";
import prismSolarImg from "@/assets/images/mod1_welcome_prismaclaro_1796506645325.jpg";
import academyHubImg from "@/assets/images/youth_academy_hub_hero_1795871011172.jpg";
import savoringImg from "@/assets/images/youth_rewirements_practice_1795871013382.jpg";
import constellationImg from "@/assets/images/youth_gamification_constellation_1795871013630.jpg";

const MODULE_STUDIO_VISUAL: Record<string, { src: string; alt: string }> = {
  mentiras: {
    src: prismSolarImg,
    alt: "Jovem brasileira sorrindo sob luz matinal girando prisma óptico de cristal que refrata arco-íris sobre o caderno aberto",
  },
  expectativas: {
    src: savoringImg,
    alt: "Cena editorial serena de caderno de linho e luz matinal representando Savoring contra a esteira hedônica",
  },
  rewirements: {
    src: academyHubImg,
    alt: "Jovens brasileiros colaborando em ambiente biofílico iluminado simbolizando vínculos e ciência aplicada",
  },
  hacks: {
    src: permaStudioImg,
    alt: "Prisma óptico 3D em vidro e pedra ardósia refratando luz âmbar e esmeralda representando equilíbrio PERMA+V",
  },
  habitos: {
    src: constellationImg,
    alt: "Esfera armilar de latão e bússola de cristal simbolizando arquitetura de hábitos WOOP e maestria",
  },
};

export default function ModuleNarrativeBriefing({ moduleId }: { moduleId: string }) {
  const brief = getModuleNarrativeBrief(moduleId);
  const arsenal = getModuleAcademyArsenal(moduleId);
  const permaHub = getPermaHubByPillar(brief.featuredPermaPillar);
  const article = getInteractiveArticleById(brief.featuredArticleId);
  const practicalTools = arsenal.practicalToolIds
    .map((id) => getPracticalToolById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const visual = MODULE_STUDIO_VISUAL[moduleId] ?? MODULE_STUDIO_VISUAL.mentiras;

  const {
    state,
    levelInfo,
    unlockedBadges,
    comboMultiplier,
    nextBestAction,
    recentLevelUp,
    dismissLevelUp,
    activateStreakShield,
    completeQuest,
  } = useYouthAcademy();

  const articleDone = state.completedArticleIds.includes(article.id);
  const tedDone = state.completedTedTalkIds.includes(arsenal.featuredTedId);

  return (
    <section
      aria-labelledby="narrative-academy-heading"
      className="space-y-5"
    >
      {/* Graphic Instructional Narrative Card — Luminous Estúdio Solar Prismático */}
      <div
        className="rounded-[26px] p-[1.5px] shadow-[0_18px_46px_-20px_rgba(22,32,51,0.16)]"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,194,203,0.48) 0%, rgba(78,173,43,0.36) 28%, rgba(255,189,12,0.52) 55%, rgba(215,23,101,0.45) 100%)",
        }}
      >
        <div className="rounded-[24.5px] bg-gradient-to-br from-white via-[#FFFDF8] to-[#F4FBF9] dark:from-[#161F31] dark:via-[#182236] dark:to-[#12262C] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Editorial Narrative & Action Links */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.13em] text-[#0B6E75] dark:text-[#5EEAD4] font-bold">
                  <span className="inline-flex items-end gap-0.5 h-3 mr-0.5" aria-hidden="true">
                    <span className="w-[3px] h-1.5 rounded-full bg-[#00C2CB]" />
                    <span className="w-[3px] h-2 rounded-full bg-[#4EAD2B]" />
                    <span className="w-[3px] h-2.5 rounded-full bg-[#FFBD0C]" />
                    <span className="w-[3px] h-3 rounded-full bg-[#D71765]" />
                  </span>
                  <span>{brief.chapterTag}</span>
                  <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                  <span className="text-[#5B6475] dark:text-slate-300 font-semibold">
                    {brief.learningSciencePrinciple}
                  </span>
                </div>

                <h3
                  id="narrative-academy-heading"
                  className="font-editorial text-2xl sm:text-3xl font-bold text-[#162033] dark:text-white leading-tight [text-wrap:balance]"
                >
                  {brief.narrativeTitle}
                </h3>

                <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                  {brief.narrativeStory}
                </p>
              </div>

              {/* 2 Luminous Integrated Module Extensions: Animated Article Lab & PERMA+V Hub */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <Link
                  to={`/artigos-interativos/${article.id}?module=${moduleId}`}
                  className="group rounded-2xl bg-white/95 dark:bg-white/5 border border-[#EAE2D3] dark:border-white/15 hover:border-[#C2410C] p-4 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#C2410C] dark:text-[#FBBF24] font-extrabold">
                      <span className="inline-flex items-center gap-1">
                        <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Artigo Animado</span>
                      </span>
                      <span>{articleDone ? "Concluído" : `+${article.xpReward} XP`}</span>
                    </div>
                    <p className="font-display text-sm font-bold text-[#162033] dark:text-white leading-snug">
                      {article.academyLabBadge}
                    </p>
                    <p className="text-xs text-[#475569] dark:text-slate-300 line-clamp-2">
                      {article.title}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#C2410C] dark:text-[#FBBF24] group-hover:translate-x-0.5 transition-transform">
                    <span>Abrir laboratório</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>

                <Link
                  to={`/perma?pillar=${permaHub.pillar}&module=${moduleId}`}
                  className="group rounded-2xl bg-white/95 dark:bg-white/5 border border-[#DCEEEB] dark:border-white/15 hover:border-[#0B6E75] p-4 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#0B6E75] dark:text-[#5EEAD4] font-extrabold">
                      <span className="inline-flex items-center gap-1 whitespace-nowrap">
                        <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>PERMA+V · Pilar {permaHub.letter}</span>
                      </span>
                      <span className="whitespace-nowrap shrink-0">{permaHub.tools.length} práticas</span>
                    </div>
                    <p className="font-display text-sm font-bold text-[#162033] dark:text-white leading-snug">
                      {permaHub.title}
                    </p>
                    <p className="text-xs text-[#475569] dark:text-slate-300 line-clamp-2">
                      {permaHub.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0B6E75] dark:text-[#5EEAD4] group-hover:translate-x-0.5 transition-transform">
                    <span>Praticar pilar {permaHub.letter}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </div>

              {/* Arsenal da Academia neste Módulo: 2 Ferramentas Práticas + 1 TED Talk PT-BR */}
              <div className="pt-4 border-t border-[#EAE2D3] dark:border-white/10 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-[#5B6475] dark:text-slate-400">
                    Arsenal da Academia neste Módulo · 2 Ferramentas + 1 TED PT-BR
                  </p>
                  <Link
                    to="/academia-felicidade?tab=ferramentas"
                    className="text-[11px] font-bold text-[#0B6E75] dark:text-[#5EEAD4] hover:underline"
                  >
                    Ver todas (13)
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {practicalTools.map((tool) => {
                    const done = state.completedPracticalToolIds.includes(tool.id);
                    return (
                      <Link
                        key={tool.id}
                        to={`${tool.route}?module=${moduleId}`}
                        className="group rounded-xl bg-white/95 dark:bg-white/5 hover:bg-[#FFFBF2] dark:hover:bg-white/10 border border-[#EAE2D3] dark:border-white/15 hover:border-[#D97706] px-3.5 py-3 shadow-2xs transition-all flex flex-col justify-between gap-2"
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#FBBF24]">
                            <Wrench className="w-3 h-3" aria-hidden="true" />
                            <span>{tool.durationLabel}</span>
                          </span>
                          {done ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-label="Concluída" />
                          ) : (
                            <span className="font-mono text-[10px] text-[#5B6475] dark:text-slate-400">{tool.xpLabel}</span>
                          )}
                        </div>
                        <p className="text-xs font-bold text-[#162033] dark:text-white leading-snug group-hover:text-[#0B6E75] dark:group-hover:text-[#5EEAD4] transition-colors">
                          {tool.shortName}
                        </p>
                      </Link>
                    );
                  })}
                  <Link
                    to={`/perma?view=ted&talk=${arsenal.featuredTedId}`}
                    className="group rounded-xl bg-white/95 dark:bg-white/5 hover:bg-[#F2FBFC] dark:hover:bg-white/10 border border-[#EAE2D3] dark:border-white/15 hover:border-[#0B6E75] px-3.5 py-3 shadow-2xs transition-all flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0B6E75] dark:text-[#5EEAD4]">
                        <Film className="w-3 h-3" aria-hidden="true" />
                        <span>TED PT-BR</span>
                      </span>
                      {tedDone ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-label="Concluído" />
                      ) : (
                        <span className="font-mono text-[10px] text-[#5B6475] dark:text-slate-400">+25 XP</span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-[#162033] dark:text-white leading-snug line-clamp-2 group-hover:text-[#0B6E75] dark:group-hover:text-[#5EEAD4] transition-colors">
                      {arsenal.featuredTedSpeaker}: {arsenal.featuredTedTitle}
                    </p>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Golden-Hour Studio Visual + Module Quest Overlay */}
            <div className="lg:col-span-5 relative min-h-[280px] bg-[#162033] flex flex-col justify-end overflow-hidden border-t lg:border-t-0 lg:border-l border-[#EAE2D3] dark:border-white/10">
              <img
                src={visual.src}
                alt={visual.alt}
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(16,24,40,0.88) 0%, rgba(16,24,40,0.34) 48%, rgba(16,24,40,0.08) 100%)",
                }}
              />
              <div className="relative z-10 p-6 space-y-2.5 text-white">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFBD0C] font-bold inline-flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Missão do Módulo · {brief.moduleQuestTitle}</span>
                </p>
                <p className="text-sm text-white/95 leading-relaxed">
                  {brief.moduleQuestAction}
                </p>
                <Link
                  to="/academia-felicidade"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 hover:bg-white text-[#162033] text-xs font-bold shadow-sm transition-colors mt-1"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C2410C]" aria-hidden="true" />
                  <span>Explorar toda a Academia da Felicidade</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Gamification HUD synced with Academy Progress */}
      <YouthGamificationSuite
        variant="compact"
        state={state}
        levelInfo={levelInfo}
        unlockedBadges={unlockedBadges}
        comboMultiplier={comboMultiplier}
        nextBestAction={nextBestAction}
        recentLevelUp={recentLevelUp}
        onDismissLevelUp={dismissLevelUp}
        onActivateStreakShield={activateStreakShield}
        onCompleteQuest={completeQuest}
      />
    </section>
  );
}
