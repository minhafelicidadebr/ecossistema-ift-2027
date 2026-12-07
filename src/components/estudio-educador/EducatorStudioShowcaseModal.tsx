import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Headphones,
  Layers,
  Map,
  Presentation,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { buildEducatorStudioDeepLink } from "@/lib/estudio-educador/educatorPromptEngine";
import vitrine7FormacoesImg from "@/assets/images/estudio_educador_vitrine_7formacoes_1796442880039.jpg";

export interface EducatorStudioShowcaseModalProps {
  open: boolean;
  onClose: () => void;
  moduleKey: string;
  moduleLabel: string;
  moduleTitle: string;
  programLabel?: string;
}

const FEATURE_CARDS = [
  {
    id: "slides",
    icon: Presentation,
    accentHex: "#0F766E",
    bgLight: "bg-[#0F766E]/10 dark:bg-[#2DD4BF]/15",
    iconClass: "text-[#0F766E] dark:text-[#2DD4BF]",
    kicker: "01 · APRESENTAÇÃO EM SALA",
    title: "15 Slides Prontos para Projetar",
    description:
      "Estrutura completa de 50 minutos criada com princípios de neuroaprendizagem: abertura curiosa, ciência clara, dinâmica em dupla e fechamento inspirador — pronta em PowerPoint ou PDF.",
    deliverables: ["Roteiro de fala do professor", "Exportação direta em .PPTX e PDF"],
  },
  {
    id: "podcast",
    icon: Headphones,
    accentHex: "#D96B16",
    bgLight: "bg-[#D96B16]/10 dark:bg-[#F59E0B]/15",
    iconClass: "text-[#D96B16] dark:text-[#FBBF24]",
    kicker: "02 · ÁUDIO CRIATIVO",
    title: "Podcast-Aula em 2 Vozes",
    description:
      "Uma conversa envolvente, leve e natural entre dois apresentadores brasileiros explicando o tema com exemplos reais — perfeita para enviar aos alunos, famílias ou equipe pedagógica.",
    deliverables: ["Player com controle de velocidade", "Roteiro completo para imprimir"],
  },
  {
    id: "infographics",
    icon: Map,
    accentHex: "#15803D",
    bgLight: "bg-[#15803D]/10 dark:bg-[#4ADE80]/15",
    iconClass: "text-[#15803D] dark:text-[#4ADE80]",
    kicker: "03 · PLANOS & RECURSOS VISUAIS",
    title: "Infográficos, Mapas & Planos 50 min",
    description:
      "Gere mapas mentais, guias de estudo, cartões de revisão, quizzes rápidos e planos de aula completos já alinhados à BNCC e às 5 competências socioemocionais CASEL.",
    deliverables: ["Alinhamento BNCC & CASEL", "Adaptação automática à faixa etária"],
  },
  {
    id: "visuals",
    icon: Camera,
    accentHex: "#BE185D",
    bgLight: "bg-[#BE185D]/10 dark:bg-[#F472B6]/15",
    iconClass: "text-[#BE185D] dark:text-[#F472B6]",
    kicker: "04 · MÍDIAS & CAMPANHAS ESCOLARES",
    title: "Imagens Fotorrealistas & Roteiros",
    description:
      "Receba direções de imagem com acabamento cinematográfico para cartazes, murais, redes da escola e reuniões com pais — tudo pronto para copiar em um clique, sem precisar saber programar.",
    deliverables: ["Visual acolhedor e realista", "Sem termos técnicos difíceis"],
  },
] as const;

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Já abre treinado neste módulo",
    detail:
      "Os conceitos científicos, autores verificados e práticas desta aula já vêm carregados automaticamente.",
  },
  {
    step: "02",
    title: "Escolha turma e formato",
    detail:
      "Defina se a aula é para Fundamental II, Ensino Médio, professores ou famílias — em 1 clique.",
  },
  {
    step: "03",
    title: "Crie, ouça, projete ou baixe",
    detail:
      "Gere seus slides, Podcast-Aula e materiais visuais na hora para usar amanhã em sala.",
  },
] as const;

export function EducatorStudioShowcaseModal({
  open,
  onClose,
  moduleKey,
  moduleLabel,
  moduleTitle,
  programLabel = "Ecossistema Felicidade para Todos",
}: EducatorStudioShowcaseModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const deepLinkUrl = buildEducatorStudioDeepLink(moduleKey);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="educator-studio-showcase-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#080E1A]/75 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FAF8F3] dark:bg-[#0D1424] border border-[#E4DEC9] dark:border-slate-700/80 shadow-2xl">
        {/* 5-Petal Luminous Top Seam */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full sticky top-0 z-20"
          style={{
            background:
              "linear-gradient(90deg, #FEA917 0%, #00C2CB 25%, #D71765 50%, #4EAD2B 75%, #FFBD0C 100%)",
          }}
        />

        {/* Editorial Hero Header with Photographic Backdrop */}
        <div className="relative overflow-hidden bg-[#0A101D] text-white">
          <img
            src={vitrine7FormacoesImg}
            alt="Professores criando aulas e materiais visuais no Estúdio Educador com IA"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A101D] via-[#0A101D]/90 to-[#0A101D]/60"
          />

          <div className="relative px-5 sm:px-8 pt-6 pb-6 sm:pt-7 sm:pb-7">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2.5 max-w-2xl">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2DD4BF] inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Estúdio Educador com IA · Criação de Aulas & Mídias</span>
                </p>

                <h2
                  id="educator-studio-showcase-title"
                  className="font-editorial text-2xl sm:text-[1.85rem] font-semibold tracking-tight text-white leading-[1.15] [text-wrap:balance]"
                >
                  Transforme este módulo em aulas completas, Podcast-Aula e mídias prontas em minutos.
                </h2>

                <p className="text-sm text-slate-200 leading-relaxed">
                  Um espaço visual desenhado para professores e gestores — sem linguagem técnica. Você entra já com toda a ciência deste módulo organizada e sai com materiais prontos para engajar sua turma.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela explicativa do Estúdio Educador"
                className="h-10 w-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Contextual Module Pre-Loaded Strip */}
            <div className="mt-5 rounded-xl bg-white/10 border border-white/15 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-8 w-8 rounded-lg bg-[#0F766E] text-white flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber-300 font-semibold">
                    Módulo já preparado para você · {programLabel}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-white truncate">
                    {moduleLabel} — {moduleTitle}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] font-semibold text-emerald-300 inline-flex items-center gap-1.5 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Base científica verificada · LGPD Art. 14
              </span>
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="px-5 sm:px-8 py-6 sm:py-7 space-y-6">
          {/* 4 Separated Icon Cards */}
          <div>
            <div className="mb-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                O que você cria dentro do Estúdio Educador
              </p>
              <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#0F172A] dark:text-white mt-0.5">
                Quatro frentes criativas reunidas em um só lugar
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FEATURE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.id}
                    className="rounded-2xl bg-white dark:bg-[#131C30] border border-[#E5DEC9] dark:border-slate-800 p-5 flex flex-col justify-between gap-4 shadow-xs"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${card.bgLight}`}
                        >
                          <Icon
                            className={`w-5 h-5 ${card.iconClass}`}
                            strokeWidth={1.85}
                            aria-hidden="true"
                          />
                        </div>
                        <div className="min-w-0">
                          <p
                            className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em]"
                            style={{ color: card.accentHex }}
                          >
                            {card.kicker}
                          </p>
                          <h4 className="font-editorial text-lg font-semibold text-[#0F172A] dark:text-white leading-snug mt-0.5">
                            {card.title}
                          </h4>
                        </div>
                      </div>

                      <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#EFE9DC] dark:border-slate-800 space-y-1.5">
                      {card.deliverables.map((item) => (
                        <p
                          key={item}
                          className="text-xs font-medium text-[#162033] dark:text-slate-200 flex items-center gap-2"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </p>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* 3-Step Visual Flow */}
          <div className="rounded-2xl bg-white dark:bg-[#131C30] border border-[#E5DEC9] dark:border-slate-800 p-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D96B16] dark:text-[#FBBF24] mb-3">
              Como funciona na prática — 3 passos simples
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl bg-[#FAF8F3] dark:bg-[#0C1424] border border-[#ECE5D3] dark:border-slate-800 p-3.5 space-y-1.5"
                >
                  <span className="font-mono text-xs font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                    PASSO {item.step}
                  </span>
                  <h4 className="text-sm font-semibold text-[#0F172A] dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Action Bar */}
          <div className="pt-2 border-t border-[#E5DEC9] dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <Link
              to="/estudio-educador-ia"
              onClick={onClose}
              className="min-h-[44px] px-4 rounded-xl border border-[#D4CBB8] dark:border-slate-700 bg-white dark:bg-[#131C30] hover:bg-[#F3EFE4] dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold text-[#162033] dark:text-slate-200 inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Explorar todos os 40 módulos</span>
            </Link>

            <Link
              to={deepLinkUrl}
              onClick={onClose}
              data-testid="showcase-modal-open-studio-cta"
              className="min-h-[46px] px-6 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Abrir Estúdio pronto para este módulo</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EducatorStudioShowcaseModal;
