import { useEffect, useRef } from "react";
import { Compass } from "lucide-react";
import AlegriaChat from "@/curso/components/AlegriaChat";
import type { AxisModuleChatMeta } from "@/curso/hooks/useAlegriaChat";

interface Props {
  axisId: string;
  moduleId: string;
  moduleMeta?: AxisModuleChatMeta;
  accentColor?: string;
  compact?: boolean;
  fullHeight?: boolean;
  onPermaComplete?: () => void;
}

const AXIS_FOCUS_TAGS: Record<string, string[]> = {
  "1": ["PERMA+V", "Hedonia vs Eudaimonia", "Modelo 50/40/10"],
  "2": ["17 ODS & Bem-Estar", "Biofilia", "Sustentabilidade Humana"],
  "3": ["Flow (Csikszentmihalyi)", "Renda & Bem-Estar 2023", "Capital Psicológico"],
  "4": ["Educação Positiva", "Competências CASEL", "Forças de Caráter VIA"],
  "5": ["PEC 19/2010", "Abordagem das Capacidades", "Dignidade Humana"],
  "6": ["Segurança Psicológica", "Domínios DRIVER", "NR-1 Psicossocial"],
  "7": ["World Happiness Report", "Fatores de Cantril", "Prossocialidade"],
};

const AlegriaHeroPanel = ({
  axisId,
  moduleId,
  moduleMeta,
  accentColor = "#0F766E",
  compact = false,
  fullHeight = false,
  onPermaComplete,
}: Props) => {
  const chatRef = useRef<HTMLDivElement>(null);
  const tags = AXIS_FOCUS_TAGS[axisId] || AXIS_FOCUS_TAGS["1"];

  useEffect(() => {
    const handler = () =>
      chatRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.addEventListener("alegria:focus-chat", handler);
    return () => window.removeEventListener("alegria:focus-chat", handler);
  }, []);

  const triggerPrompt = (prompt: string) => {
    window.dispatchEvent(new CustomEvent("alegria:ask-context", { detail: { prompt } }));
  };

  return (
    <section
      ref={chatRef}
      id={`alegria-chat-${axisId}`}
      aria-label={`Mentora AlegrIA · Eixo ${axisId}`}
      className={`scroll-mt-28 flex flex-col gap-2.5 ${fullHeight ? "h-full min-h-0" : ""}`}
    >
      {/* Single-Line Compact Contextual Topic Strip */}
      <div className="flex items-center justify-between gap-1.5 overflow-x-auto scrollbar-none px-0.5 shrink-0">
        <div className="flex items-center gap-1.5 shrink-0">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() =>
                triggerPrompt(
                  `Explique "${tag}" conectado ao módulo "${moduleMeta?.title || `Eixo 0${axisId}`}" com base científica verificada.`,
                )
              }
              className="min-h-[28px] px-2.5 rounded-lg border border-border bg-card hover:bg-muted text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              # {tag}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            window.dispatchEvent(new CustomEvent("alegria:command", { detail: "/perma" }))
          }
          className="min-h-[28px] px-2.5 rounded-lg border border-border bg-card hover:bg-muted text-[11px] font-semibold text-primary inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          PERMA+V
        </button>
      </div>

      <AlegriaChat
        onPermaComplete={onPermaComplete}
        axisId={axisId}
        moduleId={moduleId}
        moduleMeta={moduleMeta}
        compact={compact}
        fullHeight={fullHeight}
        accentColor={accentColor}
      />
    </section>
  );
};

export default AlegriaHeroPanel;
