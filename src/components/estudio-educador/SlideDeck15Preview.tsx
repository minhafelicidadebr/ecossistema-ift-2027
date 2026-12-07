import { useCallback, useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Copy,
  Headphones,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  Maximize2,
  MessageSquareText,
  Pause,
  Play,
  Presentation,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import {
  LIVE_DEMO_DECKS,
  NOTEBOOKLM_15_SLIDE_BLUEPRINT,
  type DemoSlideCard,
} from "@/lib/estudio-educador/educatorPromptEngine";
import { VisualInfographicRenderer } from "@/components/estudio-educador/VisualInfographicRenderer";
import type {
  InfographicOrientation,
  InfographicVisualStyleId,
  VisualInfographicData,
} from "@/lib/estudio-educador/infographicStylePresets";
import studioHeroImg from "@/assets/images/estudio_educador_hero_1796049012678.jpg";
import slideClassroomImg from "@/assets/images/slide_hollywood_descoberta_1796049014523.jpg";
import slideCampaignImg from "@/assets/images/slide_hollywood_campanha_1796049013787.jpg";
import podcastStudioImg from "@/assets/images/estudio_educador_podcast_cinema_1796442880461.jpg";

type ShowcaseTab = "slides" | "podcast" | "infographic";
type SlideVisualRole = "cover" | "stat" | "contrast" | "activity" | "story" | "closing";

const VARIANT_IMAGES: Record<DemoSlideCard["visualVariant"], { src: string; alt: string }> = {
  hero: {
    src: studioHeroImg,
    alt: "Educadores em estúdio escolar brasileiro planejando aulas com apresentações visuais",
  },
  classroom: {
    src: slideClassroomImg,
    alt: "Professora e adolescentes brasileiros engajados em roda de conversa em sala iluminada",
  },
  campaign: {
    src: slideCampaignImg,
    alt: "Comunidade escolar brasileira reunida em pátio ensolarado celebrando semana do bem-estar",
  },
};

function getSlideRole(slideNumber: number): SlideVisualRole {
  if (slideNumber === 1) return "cover";
  if (slideNumber === 2 || slideNumber === 6 || slideNumber === 13) return "stat";
  if (slideNumber === 3 || slideNumber === 4 || slideNumber === 5) return "contrast";
  if (slideNumber === 8 || slideNumber === 11 || slideNumber === 12) return "activity";
  if (slideNumber === 14 || slideNumber === 15) return "closing";
  return "story";
}

const ROLE_LABELS: Record<SlideVisualRole, string> = {
  cover: "Abertura",
  stat: "Dado em Destaque",
  contrast: "Mito x Ciência",
  activity: "Dinâmica em Sala",
  story: "Reflexão & História",
  closing: "Desafio Prático",
};

function extractHighlightMetric(slide: DemoSlideCard): { value: string; caption: string } {
  const combined = `${slide.headline} ${slide.onScreenBullets.join(" ")} ${slide.infographicCallout}`;
  const percentMatch = combined.match(/\d{1,3}%/);
  if (percentMatch) {
    return { value: percentMatch[0], caption: "Evidência em destaque neste slide" };
  }
  const yearsMatch = combined.match(/\d{2,3}\s*anos/i);
  if (yearsMatch) {
    return { value: yearsMatch[0], caption: "Base de pesquisa longitudinal" };
  }
  if (slide.slideNumber === 2) {
    return { value: "85 anos", caption: "Estudo de Harvard sobre bem-estar e vínculos" };
  }
  if (slide.slideNumber === 6) {
    return { value: "50 · 40 · 10", caption: "Fatores estudados na ciência da felicidade" };
  }
  return { value: "7 dias", caption: "Micro-hábito com impacto mensurável" };
}

interface PodcastTurn {
  id: number;
  speaker: "Prof. Clara" | "Prof. Lucas";
  role: string;
  chapterIndex: number;
  timestamp: string;
  durationSec: number;
  text: string;
}

const PODCAST_CHAPTERS = [
  { index: 0, time: "00:00", title: "Abertura: Felicidade se aprende na escola" },
  { index: 1, time: "00:26", title: "O mito que engana quase toda sala de aula" },
  { index: 2, time: "00:58", title: "A prática de 60 segundos que muda o clima" },
] as const;

const DEMO_PODCAST_TURNS: PodcastTurn[] = [
  {
    id: 0,
    speaker: "Prof. Clara",
    role: "Apresentadora · Educação e Bem-Estar",
    chapterIndex: 0,
    timestamp: "00:00",
    durationSec: 13,
    text: "Olá, professores! Hoje vamos conversar sobre uma pergunta que todo educador já fez: será que felicidade é só sorte, ou dá para treinar o bem-estar dentro da sala de aula?",
  },
  {
    id: 1,
    speaker: "Prof. Lucas",
    role: "Convidado · Ciência Aplicada à Escola",
    chapterIndex: 0,
    timestamp: "00:13",
    durationSec: 13,
    text: "Essa é a melhor parte das pesquisas recentes, Clara. A ciência mostra que bem-estar não é sorriso forçado o tempo inteiro — é um conjunto de habilidades que estudantes e professores podem praticar todos os dias.",
  },
  {
    id: 2,
    speaker: "Prof. Clara",
    role: "Apresentadora · Educação e Bem-Estar",
    chapterIndex: 1,
    timestamp: "00:26",
    durationSec: 16,
    text: "Muita gente acredita que só vai ser feliz depois da nota máxima, da formatura ou das férias. Só que, segundo estudos clássicos da Psicologia Positiva, quando a escola cultiva vínculos e propósito antes, o próprio aprendizado melhora.",
  },
  {
    id: 3,
    speaker: "Prof. Lucas",
    role: "Convidado · Ciência Aplicada à Escola",
    chapterIndex: 1,
    timestamp: "00:42",
    durationSec: 16,
    text: "Exatamente! O estudo mais longo de Harvard sobre desenvolvimento humano acompanhou pessoas por mais de 85 anos e apontou que a qualidade das nossas relações é o maior protetor da saúde física e emocional.",
  },
  {
    id: 4,
    speaker: "Prof. Clara",
    role: "Apresentadora · Educação e Bem-Estar",
    chapterIndex: 2,
    timestamp: "00:58",
    durationSec: 16,
    text: "E como levar isso para uma aula de 50 minutos sem complicar? Uma ideia simples é abrir a aula com 60 segundos de escuta em duplas: cada aluno conta uma coisa boa que aconteceu na semana e o colega só escuta com atenção.",
  },
  {
    id: 5,
    speaker: "Prof. Lucas",
    role: "Convidado · Ciência Aplicada à Escola",
    chapterIndex: 2,
    timestamp: "01:14",
    durationSec: 14,
    text: "Em um minuto a turma desacelera, sente pertencimento e fica muito mais aberta para aprender. Pequenos gestos constantes transformam o clima inteiro da escola!",
  },
];

const SHOWCASE_INFOGRAPHIC_DATA: VisualInfographicData = {
  title: "Os 5 Pilares de uma Sala Mais Feliz",
  subtitle: "Método PERMA+V · Dimensões do Bem-Estar na Prática Escolar",
  heroStat: "5 Pilares",
  heroStatLabel: "Dimensões científicas que fortalecem o aprendizado e a convivência",
  executiveLead:
    "O bem-estar na escola não depende de grandes eventos: ele cresce quando combinamos emoções saudáveis, engajamento, relações de confiança, sentido e cuidado com o corpo no dia a dia da turma.",
  sourcesUsed: [
    "Martin Seligman (2011) · Florescer e Método PERMA",
    "Estudo Longitudinal de Harvard · Waldinger & Schulz (2023)",
    "Sonja Lyubomirsky (2005) · Ações Intencionais de Bem-Estar",
  ],
  sections: [
    {
      heading: "Emoções Positivas & Acolhimento",
      tag: "Pilar P",
      highlightStat: "3 min",
      summary: "Abrir a aula com gratidão ou curiosidade amplia a atenção e reduz a tensão.",
      items: [
        "Comece a aula destacando uma conquista simples da turma.",
        "Valide sentimentos difíceis sem cobrar positividade forçada.",
      ],
    },
    {
      heading: "Engajamento & Fluxo no Aprender",
      tag: "Pilar E",
      highlightStat: "Foco",
      summary: "Desafios na medida certa despertam interesse real e diminuem a distração.",
      items: [
        "Divida tarefas longas em metas curtas com retorno rápido.",
        "Dê escolhas reais sobre como apresentar um trabalho.",
      ],
    },
    {
      heading: "Relações de Confiança na Escola",
      tag: "Pilar R",
      highlightStat: "85 anos",
      summary: "Vínculos respeitosos são o fator nº 1 de proteção emocional na juventude.",
      items: [
        "Promova duplas rotativas de escuta ativa sem interrupção.",
        "Combine regras de respeito construídas junto com os alunos.",
      ],
    },
    {
      heading: "Propósito, Conquista & Vitalidade",
      tag: "M · A · V",
      highlightStat: "+Energia",
      summary: "Conectar o conteúdo à vida real e cuidar do sono e do movimento sustenta a motivação.",
      items: [
        "Mostre como o tema da aula ajuda a comunidade ou o futuro do aluno.",
        "Inclua pausas de 60 segundos para respirar e alongar entre blocos.",
      ],
    },
  ],
  microPractice60s:
    "Nos primeiros 60 segundos da aula, peça que cada estudante vire para o colega ao lado e compartilhe 1 aprendizado ou momento bom dos últimos dias enquanto o outro apenas escuta e agradece.",
  citations: [
    "Seligman, M. (2011). Flourish.",
    "Waldinger, R. & Schulz, M. (2023). The Good Life.",
    "Instituto Felicidade para Todos · Formação 7 Eixos",
  ],
};

function openAlegriaWithPrompt(prompt: string) {
  window.dispatchEvent(new CustomEvent("mf:open-alegria", { detail: { prompt } }));
}

function SlideStageCanvas({
  slide,
  deckLabel,
  fullscreen = false,
}: {
  slide: DemoSlideCard;
  deckLabel: string;
  fullscreen?: boolean;
}) {
  const role = getSlideRole(slide.slideNumber);
  const slideImage = VARIANT_IMAGES[slide.visualVariant];
  const metric = extractHighlightMetric(slide);

  const stageAspect = fullscreen
    ? "w-full h-full min-h-[420px] sm:min-h-[540px]"
    : "aspect-[16/10] sm:aspect-video w-full";

  if (role === "cover") {
    return (
      <div className={`relative ${stageAspect} overflow-hidden bg-[#0B1220]`}>
        <img
          src={slideImage.src}
          alt={slideImage.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-tr from-[#07111E]/95 via-[#07111E]/75 to-[#0F766E]/35"
          aria-hidden="true"
        />
        <div
          className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0F766E] via-[#F59E0B] to-[#D96B16]"
          aria-hidden="true"
        />

        <div className="relative z-10 h-full p-5 sm:p-8 flex flex-col justify-between text-white">
          <div className="flex items-center justify-between gap-3 text-[11px] sm:text-xs font-semibold">
            <span className="text-amber-300 uppercase tracking-[0.14em]">
              {slide.sectionTag} · {ROLE_LABELS[role]}
            </span>
            <span className="font-mono tabular-nums text-white/90">
              SLIDE {String(slide.slideNumber).padStart(2, "0")} / 15
            </span>
          </div>

          <div className="space-y-3 sm:space-y-4 max-w-2xl my-auto py-3">
            <h3
              data-testid={fullscreen ? undefined : "active-slide-headline"}
              className={`font-editorial font-bold leading-[1.12] tracking-tight text-white ${
                fullscreen ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl md:text-4xl"
              }`}
            >
              {slide.headline}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-xl">
              {slide.onScreenBullets[0]}
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-[11px] sm:text-xs text-amber-200 font-medium">
              {slide.onScreenBullets.slice(1).map((b, i) => (
                <span key={i} className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF]" aria-hidden="true" />
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[11px] text-slate-200/85">
            <span className="font-semibold text-white/95">{deckLabel}</span>
            <span>Instituto Felicidade para Todos</span>
          </div>
        </div>
      </div>
    );
  }

  if (role === "stat") {
    return (
      <div
        className={`relative ${stageAspect} overflow-hidden bg-[#0A1324] text-white flex flex-col justify-between p-5 sm:p-8`}
      >
        <div
          className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#0F766E]/25 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -left-20 -bottom-24 w-64 h-64 rounded-full bg-[#D96B16]/20 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] sm:text-xs">
          <span className="font-semibold uppercase tracking-[0.14em] text-[#2DD4BF]">
            {slide.sectionTag} · {ROLE_LABELS[role]}
          </span>
          <span className="font-mono tabular-nums text-slate-300">
            SLIDE {String(slide.slideNumber).padStart(2, "0")} / 15
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center my-auto py-3">
          <div className="sm:col-span-5 rounded-2xl bg-white/[0.06] border border-white/15 p-4 sm:p-5 space-y-3">
            <p className="font-editorial text-3xl sm:text-5xl font-bold tabular-nums text-amber-300 leading-none">
              {metric.value}
            </p>
            <p className="text-[11px] sm:text-xs text-slate-300 leading-snug">{metric.caption}</p>
            <div className="space-y-1.5 pt-1" aria-hidden="true">
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#2DD4BF] to-[#0F766E]" />
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D96B16]" />
              </div>
            </div>
          </div>

          <div className="sm:col-span-7 space-y-3">
            <h3
              data-testid={fullscreen ? undefined : "active-slide-headline"}
              className={`font-editorial font-bold leading-tight text-white ${
                fullscreen ? "text-2xl sm:text-4xl" : "text-lg sm:text-2xl"
              }`}
            >
              {slide.headline}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
              {slide.onScreenBullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-2 leading-snug">
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative z-10 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 text-[11px] text-slate-300">
          <span className="truncate">{slide.infographicCallout}</span>
          <span className="shrink-0 text-slate-400">Fonte científica verificada</span>
        </div>
      </div>
    );
  }

  if (role === "contrast") {
    const leftBullet = slide.onScreenBullets[0] ?? "Crença comum sobre o tema no dia a dia escolar.";
    const rightBullets = slide.onScreenBullets.slice(1);
    return (
      <div
        className={`relative ${stageAspect} overflow-hidden bg-[#FAF8F3] text-[#0F172A] flex flex-col justify-between p-5 sm:p-8`}
      >
        <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs">
          <span className="font-semibold uppercase tracking-[0.14em] text-[#D96B16]">
            {slide.sectionTag} · {ROLE_LABELS[role]}
          </span>
          <span className="font-mono tabular-nums text-slate-500">
            SLIDE {String(slide.slideNumber).padStart(2, "0")} / 15
          </span>
        </div>

        <div className="space-y-3.5 my-auto py-2">
          <h3
            data-testid={fullscreen ? undefined : "active-slide-headline"}
            className={`font-editorial font-bold leading-tight text-[#0F172A] ${
              fullscreen ? "text-2xl sm:text-4xl" : "text-lg sm:text-2xl"
            }`}
          >
            {slide.headline}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#FEF3C7]/70 border border-[#F59E0B]/40 p-3.5 sm:p-4 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                O que parece verdade
              </p>
              <p className="text-xs sm:text-sm text-[#0F172A] font-medium leading-snug">
                {leftBullet}
              </p>
            </div>

            <div className="rounded-xl bg-[#0F766E] text-white p-3.5 sm:p-4 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-200">
                O que a ciência comprova
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-white/95 leading-snug">
                {(rightBullets.length > 0 ? rightBullets : [slide.infographicCallout]).map(
                  (item, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <Check
                        className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-2.5 border-t border-[#E5DEC9] flex items-center justify-between text-[11px] text-slate-600">
          <span className="truncate">{slide.infographicCallout}</span>
          <span className="shrink-0 font-semibold text-[#0F766E]">
            Instituto Felicidade para Todos
          </span>
        </div>
      </div>
    );
  }

  if (role === "activity") {
    return (
      <div
        className={`relative ${stageAspect} overflow-hidden bg-white text-[#0F172A] flex flex-col justify-between p-5 sm:p-8`}
      >
        <div
          className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#D96B16] via-[#F59E0B] to-[#0F766E]"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs">
          <span className="font-semibold uppercase tracking-[0.14em] text-[#0F766E] inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#D96B16]" aria-hidden="true" />
            {slide.sectionTag} · Prática Guiada (3–5 min)
          </span>
          <span className="font-mono tabular-nums text-slate-500">
            SLIDE {String(slide.slideNumber).padStart(2, "0")} / 15
          </span>
        </div>

        <div className="space-y-3.5 my-auto py-2">
          <h3
            data-testid={fullscreen ? undefined : "active-slide-headline"}
            className={`font-editorial font-bold leading-tight text-[#0F172A] ${
              fullscreen ? "text-2xl sm:text-4xl" : "text-lg sm:text-2xl"
            }`}
          >
            {slide.headline}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {slide.onScreenBullets.slice(0, 3).map((step, i) => (
              <div
                key={i}
                className="rounded-xl bg-[#FAF8F3] border border-[#E5DEC9] p-3 space-y-1.5"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[#0F766E] text-white font-mono text-[11px] font-bold tabular-nums">
                  0{i + 1}
                </span>
                <p className="text-xs text-[#0F172A] leading-snug font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2.5 border-t border-[#E5DEC9] flex items-center justify-between text-[11px] text-slate-600">
          <span className="truncate font-medium text-[#0F766E]">{slide.infographicCallout}</span>
          <span className="shrink-0">Pronto para aplicar em sala</span>
        </div>
      </div>
    );
  }

  if (role === "closing") {
    return (
      <div
        className={`relative ${stageAspect} overflow-hidden bg-gradient-to-br from-[#0B172A] via-[#0E2433] to-[#0F766E] text-white flex flex-col justify-between p-5 sm:p-8`}
      >
        <div
          className="absolute bottom-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#F59E0B] via-[#EC4899] to-[#2DD4BF]"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs">
          <span className="font-semibold uppercase tracking-[0.14em] text-amber-300">
            {slide.sectionTag} · {ROLE_LABELS[role]}
          </span>
          <span className="font-mono tabular-nums text-white/80">
            SLIDE {String(slide.slideNumber).padStart(2, "0")} / 15
          </span>
        </div>

        <div className="space-y-3.5 my-auto py-2 max-w-2xl">
          <h3
            data-testid={fullscreen ? undefined : "active-slide-headline"}
            className={`font-editorial font-bold leading-tight text-white ${
              fullscreen ? "text-2xl sm:text-4xl" : "text-xl sm:text-3xl"
            }`}
          >
            {slide.headline}
          </h3>
          <div className="space-y-2">
            {slide.onScreenBullets.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 rounded-xl bg-white/10 border border-white/15 px-3.5 py-2 text-xs sm:text-sm text-white/95"
              >
                <Check className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2.5 border-t border-white/15 flex items-center justify-between text-[11px] text-amber-100">
          <span className="truncate">{slide.infographicCallout}</span>
          <span className="shrink-0 font-semibold">Instituto Felicidade para Todos</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative ${stageAspect} overflow-hidden bg-[#FAF8F3] text-[#0F172A] grid grid-cols-1 sm:grid-cols-12`}
    >
      <div className="relative sm:col-span-5 h-32 sm:h-full overflow-hidden">
        <img
          src={slideImage.src}
          alt={slideImage.alt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#08101C]/50 via-transparent to-transparent"
          aria-hidden="true"
        />
        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-[#08101C]/80 text-white text-[10px] font-mono tabular-nums">
          SLIDE {String(slide.slideNumber).padStart(2, "0")} / 15
        </span>
      </div>

      <div className="sm:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
          {slide.sectionTag} · {ROLE_LABELS[role]}
        </span>

        <div className="space-y-3 my-auto">
          <h3
            data-testid={fullscreen ? undefined : "active-slide-headline"}
            className={`font-editorial font-bold leading-tight text-[#0F172A] ${
              fullscreen ? "text-2xl sm:text-3xl" : "text-lg sm:text-2xl"
            }`}
          >
            {slide.headline}
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {slide.onScreenBullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-2 leading-snug">
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#D96B16] shrink-0"
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-2.5 border-t border-[#E5DEC9] text-[11px] text-slate-600 truncate">
          {slide.infographicCallout}
        </div>
      </div>
    </div>
  );
}

export function SlideDeck15Preview() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("slides");

  const [selectedDeckId, setSelectedDeckId] = useState<string>(LIVE_DEMO_DECKS[0].id);
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showTeacherGuide, setShowTeacherGuide] = useState<boolean>(true);
  const [showBlueprint, setShowBlueprint] = useState<boolean>(false);
  const [fullscreenSlide, setFullscreenSlide] = useState<boolean>(false);

  const [isPodcastPlaying, setIsPodcastPlaying] = useState<boolean>(false);
  const [activeTurnIdx, setActiveTurnIdx] = useState<number>(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const isPlayingRef = useRef<boolean>(false);
  const fallbackTimerRef = useRef<number | null>(null);

  const [showcaseStyle, setShowcaseStyle] = useState<InfographicVisualStyleId>("argila_3d");
  const [showcaseOrientation, setShowcaseOrientation] =
    useState<InfographicOrientation>("landscape");

  const activeDeck =
    LIVE_DEMO_DECKS.find((d) => d.id === selectedDeckId) ?? LIVE_DEMO_DECKS[0];
  const currentSlide = activeDeck.slides[slideIndex] ?? activeDeck.slides[0];

  const stopPodcastPlayback = useCallback(() => {
    isPlayingRef.current = false;
    setIsPodcastPlaying(false);
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speakTurnAt = useCallback(
    (index: number, rate: number) => {
      if (!isPlayingRef.current) return;
      if (index >= DEMO_PODCAST_TURNS.length) {
        stopPodcastPlayback();
        setActiveTurnIdx(0);
        return;
      }

      setActiveTurnIdx(index);
      const turn = DEMO_PODCAST_TURNS[index];

      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(turn.text);
        utterance.lang = "pt-BR";
        utterance.rate = rate;
        utterance.pitch = turn.speaker === "Prof. Clara" ? 1.1 : 0.88;

        const voices = window.speechSynthesis.getVoices();
        const ptVoices = voices.filter((v) => v.lang.toLowerCase().startsWith("pt"));
        if (ptVoices.length > 0) {
          utterance.voice =
            turn.speaker === "Prof. Clara"
              ? ptVoices[0]
              : ptVoices[Math.min(1, ptVoices.length - 1)];
        }

        utterance.onend = () => {
          if (isPlayingRef.current) {
            speakTurnAt(index + 1, rate);
          }
        };
        utterance.onerror = () => {
          if (isPlayingRef.current) {
            fallbackTimerRef.current = window.setTimeout(() => {
              speakTurnAt(index + 1, rate);
            }, Math.max(3000, (turn.durationSec * 1000) / rate));
          }
        };

        window.speechSynthesis.speak(utterance);
      } else {
        fallbackTimerRef.current = globalThis.window.setTimeout(() => {
          speakTurnAt(index + 1, rate);
        }, Math.max(3000, (turn.durationSec * 1000) / rate));
      }
    },
    [stopPodcastPlayback],
  );

  const handleTogglePodcast = () => {
    if (isPodcastPlaying) {
      stopPodcastPlayback();
      return;
    }
    isPlayingRef.current = true;
    setIsPodcastPlaying(true);
    speakTurnAt(activeTurnIdx, playbackRate);
  };

  const handleJumpToTurn = (turnIdx: number) => {
    setActiveTurnIdx(turnIdx);
    if (isPodcastPlaying) {
      speakTurnAt(turnIdx, playbackRate);
    }
  };

  const handleJumpToChapter = (chapterIndex: number) => {
    const firstTurn = DEMO_PODCAST_TURNS.findIndex((t) => t.chapterIndex === chapterIndex);
    if (firstTurn >= 0) {
      handleJumpToTurn(firstTurn);
    }
  };

  const handleChangeSpeed = (nextRate: number) => {
    setPlaybackRate(nextRate);
    if (isPodcastPlaying) {
      speakTurnAt(activeTurnIdx, nextRate);
    }
  };

  useEffect(() => {
    if (activeTab !== "podcast") {
      stopPodcastPlayback();
    }
  }, [activeTab, stopPodcastPlayback]);

  useEffect(() => {
    return () => {
      stopPodcastPlayback();
    };
  }, [stopPodcastPlayback]);

  useEffect(() => {
    if (activeTab !== "slides" && !fullscreenSlide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "Escape" && fullscreenSlide) {
        setFullscreenSlide(false);
      } else if (e.key === "ArrowRight") {
        setSlideIndex((prev) => (prev < activeDeck.slides.length - 1 ? prev + 1 : 0));
      } else if (e.key === "ArrowLeft") {
        setSlideIndex((prev) => (prev > 0 ? prev - 1 : activeDeck.slides.length - 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTab, fullscreenSlide, activeDeck.slides.length]);

  const handleSelectDeck = (deckId: string) => {
    setSelectedDeckId(deckId);
    setSlideIndex(0);
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handlePrev = () => {
    setSlideIndex((prev) => (prev > 0 ? prev - 1 : activeDeck.slides.length - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev < activeDeck.slides.length - 1 ? prev + 1 : 0));
  };

  const activeTurn = DEMO_PODCAST_TURNS[activeTurnIdx] ?? DEMO_PODCAST_TURNS[0];
  const podcastProgressPercent = Math.round(
    ((activeTurnIdx + (isPodcastPlaying ? 0.5 : 0)) / DEMO_PODCAST_TURNS.length) * 100,
  );

  return (
    <section
      id="modelo-15-slides"
      aria-labelledby="modelo-15-slides-heading"
      className="space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E5DEC9] dark:border-slate-800 pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
            Passo 03 · Vitrine Viva · Exemplos Interativos
          </p>
          <h2
            id="modelo-15-slides-heading"
            className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight"
          >
            Veja na prática como ficam os materiais criados no Estúdio
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Explore uma apresentação completa de 15 slides, ouça uma amostra de podcast em duas
            vozes e teste um infográfico visual com 6 estilos artísticos prontos para baixar.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Escolher formato de exemplo na vitrine"
          className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-white dark:bg-[#111B30] border border-[#DFD7C8] dark:border-slate-700 p-1.5"
        >
          {(
            [
              { id: "slides", label: "Apresentação (15 Slides)", icon: Presentation },
              { id: "podcast", label: "Podcast (2 Vozes)", icon: Headphones },
              { id: "infographic", label: "Infográfico (6 Estilos)", icon: ImageIcon },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-testid={`showcase-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#0F766E] text-white shadow-sm"
                    : "text-[#0F172A] dark:text-slate-200 hover:bg-[#FAF8F3] dark:hover:bg-slate-800"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "slides" && (
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 rounded-2xl p-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Escolher aula de exemplo">
              {LIVE_DEMO_DECKS.map((deck, idx) => {
                const isSelected = deck.id === activeDeck.id;
                return (
                  <button
                    key={deck.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    data-testid={`demo-deck-tab-${idx + 1}`}
                    onClick={() => handleSelectDeck(deck.id)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#0F172A] text-white border-[#0F172A] dark:bg-[#0F766E] dark:border-[#0F766E]"
                        : "bg-[#FAF8F3] dark:bg-[#0B1220] text-[#0F172A] dark:text-slate-200 border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E]"
                    }`}
                  >
                    {deck.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong>{activeDeck.targetAudience}</strong> · {activeDeck.duration} · Use as setas{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-[#FAF8F3] dark:bg-slate-800 border border-[#DFD7C8] dark:border-slate-700 font-mono text-[10px]">
                ←
              </kbd>{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-[#FAF8F3] dark:bg-slate-800 border border-[#DFD7C8] dark:border-slate-700 font-mono text-[10px]">
                →
              </kbd>
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <div className="xl:col-span-8 space-y-3.5">
              <div
                className="rounded-2xl overflow-hidden border border-[#DFD7C8] dark:border-slate-700 shadow-xl bg-[#0B1220]"
                data-testid="live-slide-stage"
              >
                <SlideStageCanvas slide={currentSlide} deckLabel={activeDeck.label} />

                <div className="px-4 py-3 bg-[#0F172A] border-t border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      data-testid="slide-prev-btn"
                      className="min-h-[38px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Anterior</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      data-testid="slide-next-btn"
                      className="min-h-[38px] px-3.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Próximo</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="text-xs font-mono tabular-nums text-slate-300">
                    Slide {String(currentSlide.slideNumber).padStart(2, "0")} de 15 ·{" "}
                    <span className="text-amber-300 font-sans font-semibold">
                      {ROLE_LABELS[getSlideRole(currentSlide.slideNumber)]}
                    </span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setFullscreenSlide(true)}
                    className="min-h-[38px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#2DD4BF]" aria-hidden="true" />
                    <span>Tela Cheia</span>
                  </button>
                </div>
              </div>

              <div
                className="flex gap-2 overflow-x-auto pb-1.5"
                role="navigation"
                aria-label="Navegar pelos 15 slides da apresentação"
              >
                {activeDeck.slides.map((s, idx) => {
                  const active = idx === slideIndex;
                  const role = getSlideRole(s.slideNumber);
                  return (
                    <button
                      key={s.slideNumber}
                      type="button"
                      data-testid={`slide-step-${s.slideNumber}`}
                      onClick={() => setSlideIndex(idx)}
                      aria-current={active ? "step" : undefined}
                      className={`shrink-0 w-36 text-left rounded-xl p-2.5 border transition-all cursor-pointer ${
                        active
                          ? "bg-[#0F766E] text-white border-[#0F766E] shadow-md"
                          : "bg-white dark:bg-[#111B30] text-[#0F172A] dark:text-slate-200 border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 text-[10px] font-mono tabular-nums">
                        <span
                          className={
                            active
                              ? "text-amber-200 font-bold"
                              : "text-[#0F766E] dark:text-[#2DD4BF] font-bold"
                          }
                        >
                          {String(s.slideNumber).padStart(2, "0")}
                        </span>
                        <span className={active ? "text-white/80" : "text-slate-500 dark:text-slate-400"}>
                          {ROLE_LABELS[role].split(" ")[0]}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] font-semibold leading-snug line-clamp-2">
                        {s.headline}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="xl:col-span-4 space-y-3.5">
              <div className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowTeacherGuide((v) => !v)}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-left bg-[#FAF8F3] dark:bg-[#0D1628] border-b border-[#E5DEC9] dark:border-slate-800 cursor-pointer"
                >
                  <span className="text-xs font-bold text-[#0F172A] dark:text-white inline-flex items-center gap-1.5">
                    <MessageSquareText
                      className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]"
                      aria-hidden="true"
                    />
                    Guia do Professor (Slide {String(currentSlide.slideNumber).padStart(2, "0")})
                  </span>
                  {showTeacherGuide ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </button>

                {showTeacherGuide && (
                  <div className="p-4 space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E] dark:text-[#2DD4BF]">
                          Sugestão de fala em sala
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(currentSlide.teacherNarrative, "narrative")}
                          className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F766E] inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedKey === "narrative" ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" /> Copiado
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" /> Copiar fala
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-sm text-[#0F172A] dark:text-slate-100 leading-relaxed">
                        “{currentSlide.teacherNarrative}”
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#EFE9DC] dark:border-slate-800 space-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D96B16] dark:text-amber-400 inline-flex items-center gap-1">
                        <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                        Por que este slide engaja a turma
                      </span>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {currentSlide.neuroNote}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#EFE9DC] dark:border-slate-800 space-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                        Destaque visual sugerido
                      </span>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {currentSlide.infographicCallout}
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          openAlegriaWithPrompt(
                            `AlegrIA, me ajude a adaptar o Slide ${currentSlide.slideNumber} ("${currentSlide.headline}") do modelo "${activeDeck.label}" para a realidade da minha turma, com exemplos simples e acolhedores.`,
                          )
                        }
                        className="w-full min-h-[40px] px-3.5 rounded-xl bg-[#FAF8F3] dark:bg-slate-800 hover:bg-[#0F766E] hover:text-white border border-[#DFD7C8] dark:border-slate-700 text-xs font-semibold text-[#0F172A] dark:text-slate-100 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#D96B16]" aria-hidden="true" />
                        <span>Adaptar este slide com a Sra. AlegrIA</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowBlueprint((v) => !v)}
              data-testid="toggle-15-slide-blueprint"
              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FAF8F3] dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
            >
              <div className="space-y-0.5">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  Estrutura Completa · Roteiro dos 15 Slides
                </span>
                <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                  Veja o objetivo de cada slide, da abertura motivadora até o desafio final da semana
                </p>
              </div>
              <span className="min-h-[34px] px-3 rounded-lg border border-[#DFD7C8] dark:border-slate-700 text-xs font-semibold text-[#0F172A] dark:text-slate-200 inline-flex items-center gap-1.5 shrink-0">
                {showBlueprint ? (
                  <>
                    Recolher <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Ver Roteiro <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </span>
            </button>

            {showBlueprint && (
              <div className="border-t border-[#E5DEC9] dark:border-slate-800 divide-y divide-[#EFE9DC] dark:divide-slate-800">
                {NOTEBOOKLM_15_SLIDE_BLUEPRINT.map((step) => (
                  <div
                    key={step.slideNumber}
                    className="p-4 sm:px-5 grid grid-cols-1 lg:grid-cols-12 gap-3 text-xs"
                  >
                    <div className="lg:col-span-3 space-y-0.5">
                      <span className="font-mono font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                        SLIDE {String(step.slideNumber).padStart(2, "0")} · {step.block}
                      </span>
                      <h4 className="text-sm font-bold text-[#0F172A] dark:text-white">
                        {step.title}
                      </h4>
                    </div>
                    <div className="lg:col-span-4 space-y-1">
                      <span className="font-semibold text-slate-500 dark:text-slate-400 block">
                        O que entra na tela
                      </span>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {step.contentRule}
                      </p>
                    </div>
                    <div className="lg:col-span-5 space-y-1">
                      <span className="font-semibold text-slate-500 dark:text-slate-400 block">
                        Como conduzir com a turma
                      </span>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {step.narratorGuidance}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "podcast" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 rounded-2xl bg-[#0B1220] text-white border border-slate-800 overflow-hidden shadow-xl">
            <div className="relative h-52 sm:h-60 overflow-hidden">
              <img
                src={podcastStudioImg}
                alt="Educadores gravando podcast escolar em estúdio iluminado"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/45 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-semibold">
                <span className="px-2.5 py-1 rounded-md bg-[#0F766E]/90 text-white">
                  Episódio Demonstrativo · 2 Vozes
                </span>
                <span className="px-2.5 py-1 rounded-md bg-black/60 text-amber-200 font-mono tabular-nums">
                  01:28
                </span>
              </div>

              <div
                className="absolute bottom-3 right-4 flex items-end gap-1 h-7"
                aria-hidden="true"
              >
                {[18, 28, 14, 24, 20, 26, 16].map((h, i) => (
                  <span
                    key={i}
                    className={`w-1 rounded-full bg-[#2DD4BF] transition-all duration-300 ${
                      isPodcastPlaying ? "animate-pulse" : "opacity-40"
                    }`}
                    style={{
                      height: isPodcastPlaying ? `${h}px` : "6px",
                      animationDelay: `${i * 90}ms`,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2DD4BF]">
                  Podcast Escolar · Conversa Prática
                </p>
                <h3 className="font-editorial text-xl font-bold text-white leading-snug">
                  Felicidade se aprende na escola? Mitos e 1 prática de 60 segundos
                </h3>
                <p className="text-xs text-slate-300">
                  Com <strong>Prof. Clara</strong> e <strong>Prof. Lucas</strong> · Ideal para
                  enviar aos alunos ou abrir uma roda de conversa.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#2DD4BF] via-[#F59E0B] to-[#D96B16] transition-all duration-500"
                    style={{ width: `${Math.max(8, podcastProgressPercent)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-400">
                  <span>{activeTurn.timestamp}</span>
                  <span>
                    Fala {activeTurnIdx + 1} de {DEMO_PODCAST_TURNS.length}
                  </span>
                  <span>01:28</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    data-testid="showcase-podcast-play-btn"
                    onClick={handleTogglePodcast}
                    className="min-h-[44px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    {isPodcastPlaying ? (
                      <>
                        <Pause className="w-4 h-4" aria-hidden="true" />
                        <span>Pausar Áudio</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                        <span>Ouvir Podcast</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      stopPodcastPlayback();
                      setActiveTurnIdx(0);
                    }}
                    aria-label="Reiniciar episódio"
                    className="min-h-[44px] w-11 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="inline-flex items-center gap-1 rounded-xl bg-slate-900 border border-slate-800 p-1">
                  {[0.9, 1, 1.15, 1.3].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => handleChangeSpeed(rate)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold transition-colors cursor-pointer ${
                        playbackRate === rate
                          ? "bg-amber-400 text-[#0F172A]"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Capítulos do Episódio
                </p>
                <div className="space-y-1.5">
                  {PODCAST_CHAPTERS.map((chap) => {
                    const isCurrentChapter = activeTurn.chapterIndex === chap.index;
                    return (
                      <button
                        key={chap.index}
                        type="button"
                        onClick={() => handleJumpToChapter(chap.index)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center gap-2.5 transition-colors cursor-pointer ${
                          isCurrentChapter
                            ? "bg-[#0F766E]/25 border border-[#2DD4BF]/50 text-white"
                            : "bg-slate-900/70 border border-transparent hover:border-slate-700 text-slate-300"
                        }`}
                      >
                        <span className="font-mono tabular-nums text-amber-300 font-semibold">
                          {chap.time}
                        </span>
                        <span className="font-medium leading-snug">{chap.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EFE9DC] dark:border-slate-800">
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-[#0F172A] dark:text-white inline-flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  Roteiro Sincronizado (clique em qualquer fala para ouvir)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  No Estúdio acima, você gera um podcast completo sob medida para qualquer módulo da formação.
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {DEMO_PODCAST_TURNS.map((turn, idx) => {
                const isActive = idx === activeTurnIdx;
                const isClara = turn.speaker === "Prof. Clara";
                return (
                  <button
                    key={turn.id}
                    type="button"
                    onClick={() => handleJumpToTurn(idx)}
                    className={`w-full text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#FAF8F3] dark:bg-[#0D1A2B] border-[#0F766E] shadow-sm"
                        : "bg-white dark:bg-[#111B30] border-[#EFE9DC] dark:border-slate-800 hover:border-[#0F766E]/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-xs font-bold ${
                          isClara
                            ? "text-[#0F766E] dark:text-[#2DD4BF]"
                            : "text-[#D96B16] dark:text-amber-400"
                        }`}
                      >
                        {turn.speaker}
                      </span>
                      <span className="text-[11px] font-mono tabular-nums text-slate-400">
                        {turn.timestamp}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#0F172A] dark:text-slate-200 leading-relaxed">
                      {turn.text}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === "infographic" && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-[#0F172A] dark:text-white">
                Teste os 6 estilos visuais em tempo real e baixe como imagem PNG
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Alterne entre Minimalista, Argila 3D, Aquarela, Caderno Esboço, Isométrico e
                Revista Científica no painel abaixo.
              </p>
            </div>
            <a
              href="#estacao-criativa"
              className="min-h-[38px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Criar o meu Infográfico</span>
            </a>
          </div>

          <VisualInfographicRenderer
            data={SHOWCASE_INFOGRAPHIC_DATA}
            styleId={showcaseStyle}
            orientation={showcaseOrientation}
            onChangeStyle={setShowcaseStyle}
            onChangeOrientation={setShowcaseOrientation}
          />
        </div>
      )}

      {fullscreenSlide && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm p-3 sm:p-8 flex flex-col items-center justify-center gap-4"
          role="dialog"
          aria-modal="true"
          aria-label="Modo projeção em tela cheia"
        >
          <div className="w-full max-w-6xl flex items-center justify-between text-white">
            <span className="text-xs font-semibold text-amber-200">
              {activeDeck.label} · Slide {String(currentSlide.slideNumber).padStart(2, "0")} de 15
            </span>
            <button
              type="button"
              onClick={() => setFullscreenSlide(false)}
              className="min-h-[38px] px-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Fechar Projeção</span>
            </button>
          </div>

          <div className="w-full max-w-6xl rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
            <SlideStageCanvas slide={currentSlide} deckLabel={activeDeck.label} fullscreen />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="min-h-[42px] px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Slide Anterior</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[42px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Próximo Slide</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
