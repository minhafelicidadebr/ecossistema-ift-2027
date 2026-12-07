import { useState } from "react";
import {
  Award,
  CheckCircle2,
  Gift,
  Info,
  Lock,
  Sparkles,
  Ticket,
} from "lucide-react";
import {
  PROVINHA_REWARD_EXPERIENCES,
  PROVINHA_TIERS,
  type ProvinhaProfileSummary,
  type RewardImageKey,
} from "@/lib/provinha-da-alegria/provinhaEngine";

import premioCinemaImg from "@/assets/images/premio_cinema_1795986061180.jpg";
import premioTeatroImg from "@/assets/images/premio_teatro_1795986062733.jpg";
import premioNaturezaImg from "@/assets/images/premio_natureza_1795986062557.jpg";
import premioMuseuImg from "@/assets/images/premio_museu_1795986063522.jpg";
import premioBemEstarImg from "@/assets/images/premio_bemestar_1795986065943.jpg";
import premioLivrosImg from "@/assets/images/premio_livros_1795986066055.jpg";

const REWARD_IMAGE_MAP: Record<RewardImageKey, string> = {
  cinema: premioCinemaImg,
  teatro: premioTeatroImg,
  natureza: premioNaturezaImg,
  museu: premioMuseuImg,
  bemestar: premioBemEstarImg,
  livros: premioLivrosImg,
};

export interface ProvinhaRewardsShowcaseProps {
  summary: ProvinhaProfileSummary;
  onStartNextExam?: () => void;
  compact?: boolean;
}

export function ProvinhaRewardsShowcase({
  summary,
  onStartNextExam,
  compact = false,
}: ProvinhaRewardsShowcaseProps) {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");

  const visibleExperiences =
    selectedCategoryId === "all"
      ? PROVINHA_REWARD_EXPERIENCES
      : PROVINHA_REWARD_EXPERIENCES.filter((e) => e.id === selectedCategoryId);

  const progressToNextTierPercent = summary.nextTier
    ? Math.min(
        100,
        Math.round(
          (summary.totalPassedModules / Math.max(1, summary.nextTier.minModules)) * 100
        )
      )
    : 100;

  return (
    <section
      aria-label="Clube de Experiências e Parceiros do Bem-Estar"
      className="space-y-6"
    >
      {/* Header Editorial & Medidor de Elegibilidade */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="flex h-1 w-full" aria-hidden="true">
          <div className="w-1/2 bg-[#0F766E]" />
          <div className="w-[32%] bg-[#D96B16]" />
          <div className="w-[18%] bg-[#F59E0B]" />
        </div>

        <div className={compact ? "p-5 sm:p-6 space-y-5" : "p-6 sm:p-8 space-y-6"}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D96B16] dark:text-amber-400">
                Clube de Experiências &amp; Parceiros · Programa Piloto IFT
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-foreground leading-tight">
                Seu aprendizado científico abre portas para vivências reais de bem-estar
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Cada Provinha da Alegria concluída com aprovação (nota &ge; 7,0) gera um{" "}
                <strong className="font-semibold text-foreground">
                  Diplominha de Participação
                </strong>
                , soma <strong className="font-mono tabular-nums text-foreground">+100 XP</strong>{" "}
                (+25 XP bônus na nota 10) e concede{" "}
                <strong className="font-semibold text-foreground">
                  +1 Passe de Experiência
                </strong>{" "}
                para concorrer a futuros sorteios e descontos de apoiadores em cultura, natureza e
                saúde.
              </p>
            </div>

            {onStartNextExam && (
              <button
                type="button"
                onClick={onStartNextExam}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D665F] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Acumular mais Passes</span>
              </button>
            )}
          </div>

          {/* 4 KPIs de Elegibilidade */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl border border-border bg-muted/35 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Patamar Atual
              </p>
              <p className="mt-1 text-sm sm:text-base font-semibold text-foreground flex items-center gap-1.5">
                <Award className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" aria-hidden="true" />
                <span className="truncate">{summary.currentTier.title}</span>
              </p>
            </div>

            <div className="rounded-xl border border-border bg-muted/35 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Passes Acumulados
              </p>
              <p className="mt-1 font-mono text-lg font-bold tabular-nums text-[#D96B16] dark:text-amber-400 flex items-center gap-1.5">
                <Ticket className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{summary.totalPasses}</span>
              </p>
            </div>

            <div className="rounded-xl border border-border bg-muted/35 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                XP Provinha
              </p>
              <p className="mt-1 font-mono text-lg font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                {summary.totalXp} XP
              </p>
            </div>

            <div className="rounded-xl border border-border bg-muted/35 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Diplominhas (2 Trilhas)
              </p>
              <p className="mt-1 font-mono text-lg font-bold tabular-nums text-foreground">
                {summary.totalPassedModules} / {summary.totalModulesCatalog}
              </p>
            </div>
          </div>

          {/* Barra de Progressão de Patamares */}
          <div className="space-y-2.5 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium text-foreground">
                {summary.nextTier
                  ? `Faltam ${summary.modulesToNextTier} ${
                      summary.modulesToNextTier === 1 ? "Diplominha" : "Diplominhas"
                    } para alcançar o patamar ${summary.nextTier.title}`
                  : "Patamar máximo alcançado — elegibilidade integral ao Clube de Experiências!"}
              </span>
              <span className="font-mono font-semibold tabular-nums text-muted-foreground">
                {progressToNextTierPercent}%
              </span>
            </div>

            <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0F766E] via-[#D96B16] to-[#F59E0B] transition-all duration-500"
                style={{ width: `${Math.max(4, progressToNextTierPercent)}%` }}
              />
            </div>

            {/* Trilha dos 4 Patamares */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {PROVINHA_TIERS.filter((t) => t.id !== "iniciante").map((tier) => {
                const reached = summary.totalPassedModules >= tier.minModules;
                return (
                  <div
                    key={tier.id}
                    className={`rounded-lg border px-3 py-2 text-xs transition-colors ${
                      reached
                        ? "border-[#0F766E]/40 bg-[#0F766E]/8 dark:bg-[#0F766E]/15"
                        : "border-border bg-background/60 opacity-80"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-semibold text-foreground truncate">
                        {tier.title}
                      </span>
                      {reached ? (
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0"
                          aria-label="Patamar alcançado"
                        />
                      ) : (
                        <span className="font-mono text-[10px] tabular-nums text-muted-foreground shrink-0">
                          {tier.minModules}+
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-muted-foreground line-clamp-1">
                      {tier.minModules === 1
                        ? "1–2 módulos"
                        : tier.maxModules
                          ? `${tier.minModules}–${tier.maxModules} módulos`
                          : `${tier.minModules}+ módulos`}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Filtro rápido de categoria (opcional) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Projeção de Benefícios &amp; Experiências Parceiras
          </p>
          <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-foreground mt-0.5">
            6 Categorias de Vivências de Bem-Estar
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar categoria de experiências"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-muted/70 border border-border"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategoryId === "all"}
            onClick={() => setSelectedCategoryId("all")}
            className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategoryId === "all"
                ? "bg-card text-foreground border border-border shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Todas (6)
          </button>
          {PROVINHA_REWARD_EXPERIENCES.map((exp) => (
            <button
              key={exp.id}
              type="button"
              role="tab"
              aria-selected={selectedCategoryId === exp.id}
              onClick={() => setSelectedCategoryId(exp.id)}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                selectedCategoryId === exp.id
                  ? "bg-card text-foreground border border-border shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {exp.title.split("&")[0].split(",")[0].trim()}
            </button>
          ))}
        </div>
      </div>

      {/* Grid 16:9 Cinematográfico com 6 Imagens Hiper-Realistas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleExperiences.map((exp) => {
          const isUnlocked = summary.totalPasses >= exp.minPasses;
          const imageSrc = REWARD_IMAGE_MAP[exp.imageKey];
          const isBroken = Boolean(brokenImages[exp.id]);

          return (
            <article
              key={exp.id}
              className="group rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-colors hover:border-foreground/25"
            >
              <div>
                {/* Imagem 16:9 cinematográfica com scrim medido */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                  {!isBroken ? (
                    <img
                      src={imageSrc}
                      alt={`${exp.title} — experiência parceira projetada do Clube de Bem-Estar`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [exp.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-[#08151E] via-[#0F766E] to-[#D96B16] flex items-center justify-center p-6">
                      <Gift className="h-10 w-10 text-amber-200/80" aria-hidden="true" />
                    </div>
                  )}

                  {/* Scrim escuro legível apenas na faixa inferior */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#08151E]/90 via-[#08151E]/45 to-transparent"
                  />

                  <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-amber-200 truncate">
                      {exp.permaLabel}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] px-2 py-0.5 rounded-md whitespace-nowrap shrink-0 ${
                        isUnlocked
                          ? "bg-emerald-950/85 text-emerald-300 border border-emerald-400/35"
                          : "bg-slate-950/85 text-stone-100 border border-white/15"
                      }`}
                    >
                      {isUnlocked ? (
                        <>
                          <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>Elegível</span>
                        </>
                      ) : (
                        <>
                          <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>{exp.minPasses}+ Passes</span>
                        </>
                      )}
                    </span>
                  </div>
                </div>

                {/* Corpo editorial do card */}
                <div className="p-5 space-y-3">
                  <div>
                    <h4 className="font-editorial text-lg font-semibold text-foreground leading-snug">
                      {exp.title}
                    </h4>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      {exp.subtitle}
                    </p>
                  </div>

                  <div className="rounded-xl bg-muted/45 border border-border/80 px-3 py-2.5 space-y-1">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0F766E] dark:text-[#2DD4BF]">
                      {exp.benefitType}
                    </p>
                    <p className="text-xs text-foreground/85 leading-relaxed">
                      {exp.scientificBenefit}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3 border-t border-border/70 bg-muted/20 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                <span className="truncate">
                  {exp.partnerExample.replace(/^Projeção de parceria:\s*/i, "Parceiros: ")}
                </span>
                <span className="font-mono font-semibold tabular-nums whitespace-nowrap shrink-0 text-foreground/80">
                  {isUnlocked
                    ? "Ativo"
                    : `Faltam ${Math.max(0, exp.minPasses - summary.totalPasses)}`}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Nota Ética & Transparência do Programa Piloto */}
      <div className="rounded-2xl border border-border bg-muted/35 p-4 sm:p-5 flex items-start gap-3.5">
        <Info
          className="h-5 w-5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1 text-xs text-muted-foreground leading-relaxed">
          <p className="font-semibold text-foreground">
            Transparência Educacional · Programa Piloto Clube de Experiências IFT
          </p>
          <p>
            As experiências culturais, ecológicas e de bem-estar exibidas acima representam a{" "}
            <strong className="font-medium text-foreground">
              projeção ilustrativa da rede de parceiros e apoiadores
            </strong>{" "}
            em construção pelo Instituto Felicidade para Todos. A participação na Provinha da
            Alegria é 100% gratuita, educativa e sem mecânicas de aposta paga; seus XPs,
            Diplominhas e Passes ficam registrados para as futuras etapas oficiais de sorteios e
            descontos com parceiros culturais, em conformidade com a LGPD (Art. 14).
          </p>
        </div>
      </div>
    </section>
  );
}
