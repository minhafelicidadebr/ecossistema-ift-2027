import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Circle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { permaFramework } from "@/curso/data/courseData";
import { resolveTrailSteps } from "@/curso/data/contentResolver";
import ModuleRagBridgePanel from "./ModuleRagBridgePanel";

interface ResolvedDimension {
  badge: string;
  pt: string;
  color: string;
  textColor?: string;
}

const THEMATIC_DIMENSION_MAP: Record<string, ResolvedDimension> = {
  burnout: {
    badge: "V",
    pt: "Vitalidade · Prevenção de Burnout",
    color: "hsl(270, 50%, 55%)",
  },
  "segurança psicológica": {
    badge: "R",
    pt: "Relacionamentos · Segurança Psicológica",
    color: "hsl(0, 70%, 55%)",
  },
  flow: {
    badge: "E",
    pt: "Engajamento · Estado de Flow",
    color: "hsl(18, 95%, 52%)",
  },
  psycap: {
    badge: "A",
    pt: "Conquista · Capital Psicológico (HERO)",
    color: "hsl(210, 70%, 55%)",
  },
  cultura: {
    badge: "M",
    pt: "Significado · Cultura Organizacional",
    color: "hsl(145, 54%, 41%)",
  },
  rankings: {
    badge: "A",
    pt: "Relatório Mundial · Rankings e Métricas",
    color: "hsl(210, 70%, 55%)",
  },
  cuidado: {
    badge: "R",
    pt: "Relacionamentos · Cuidado e Benevolência",
    color: "hsl(0, 70%, 55%)",
  },
  generosidade: {
    badge: "P",
    pt: "Emoções Positivas · Generosidade e Partilha",
    color: "hsl(38, 92%, 45%)",
  },
  "conexão": {
    badge: "R",
    pt: "Relacionamentos · Conexão Social",
    color: "hsl(0, 70%, 55%)",
  },
  "políticas públicas": {
    badge: "M",
    pt: "Significado · Políticas Públicas Além do PIB",
    color: "hsl(145, 54%, 41%)",
  },
};

function resolveTrailDimension(dimension?: string): ResolvedDimension {
  const normalized = (dimension ?? "").trim();
  const permaMatch = permaFramework.find(
    (p) => p.letter.toUpperCase() === normalized.toUpperCase()
  );
  if (permaMatch) {
    return {
      badge: permaMatch.letter,
      pt: permaMatch.pt,
      color: permaMatch.color,
      textColor: permaMatch.letter === "P" ? "hsl(220, 20%, 15%)" : "hsl(0, 0%, 100%)",
    };
  }

  const thematicMatch = THEMATIC_DIMENSION_MAP[normalized.toLowerCase()];
  if (thematicMatch) {
    return thematicMatch;
  }

  return {
    badge: normalized ? normalized.slice(0, 2).toUpperCase() : "★",
    pt: normalized || "Prática Aplicada",
    color: "hsl(172, 66%, 32%)",
  };
}

interface ImplementationTrailProps {
  moduleId: string;
}

const ImplementationTrail = ({ moduleId }: ImplementationTrailProps) => {
  const trailSteps = resolveTrailSteps(moduleId);
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  useEffect(() => {
    setCurrentStep(0);
  }, [moduleId]);

  if (trailSteps.length === 0) {
    return (
      <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
        <div className="p-8 text-center">
          <p className="text-muted-foreground">Nenhuma prática para este módulo.</p>
        </div>
        <ModuleRagBridgePanel moduleId={moduleId} variant="trail" />
      </div>
    );
  }

  const activeIndex = currentStep % trailSteps.length;
  const step = trailSteps[activeIndex];
  const dim = resolveTrailDimension(step.dimension);

  const handleComplete = () => {
    if (responses[step.id]?.trim()) {
      setCompleted((s) => new Set(s).add(step.id));
      if (activeIndex < trailSteps.length - 1) setCurrentStep(activeIndex + 1);
    }
  };

  return (
    <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📋</span>
          <div>
            <h3 className="font-heading font-bold">Trilha de Implementação</h3>
            <p className="text-xs text-muted-foreground tabular-nums">
              {completed.size}/{trailSteps.length} práticas completadas
            </p>
          </div>
        </div>
      </div>
      {trailSteps.length > 1 && (
        <div className="px-5 py-3 flex gap-2 overflow-x-auto scrollbar-none border-b border-border">
          {trailSteps.map((s, i) => {
            const d = resolveTrailDimension(s.dimension);
            return (
              <button
                key={s.id}
                onClick={() => setCurrentStep(i)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-heading font-semibold flex-shrink-0 transition-all ${
                  i === activeIndex
                    ? "shadow-alegria text-primary-foreground"
                    : completed.has(s.id)
                      ? "bg-accent/10 text-accent"
                      : "bg-muted text-muted-foreground"
                }`}
                style={
                  i === activeIndex
                    ? { background: d.color, color: d.textColor ?? "hsl(0,0%,100%)" }
                    : {}
                }
              >
                {completed.has(s.id) ? (
                  <CheckCircle className="h-3 w-3" />
                ) : (
                  <Circle className="h-3 w-3" />
                )}
                {d.badge}
              </button>
            );
          })}
        </div>
      )}
      <div className="p-6">
        <motion.div
          key={step.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
              style={{ background: dim.color, color: dim.textColor ?? "hsl(0,0%,100%)" }}
            >
              {dim.badge}
            </div>
            <div>
              <h4 className="font-heading font-bold">{step.title}</h4>
              <p className="text-xs text-muted-foreground">{dim.pt}</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground font-body mb-4 leading-relaxed">
            {step.description}
          </p>
          <label className="text-sm font-heading font-semibold mb-2 block">
            {step.action}
          </label>
          <textarea
            value={responses[step.id] || ""}
            onChange={(e) =>
              setResponses((r) => ({ ...r, [step.id]: e.target.value }))
            }
            placeholder={step.placeholder}
            rows={4}
            className="w-full p-4 rounded-xl bg-muted text-sm font-body outline-none focus:ring-2 focus:ring-primary/30 resize-none"
          />
          <Button
            onClick={handleComplete}
            disabled={!responses[step.id]?.trim()}
            className="mt-4 rounded-full gradient-warm border-0 font-heading"
            style={{ color: "hsl(0,0%,100%)" }}
          >
            {completed.has(step.id) ? "Atualizar" : "Completar Prática"}
            <Sparkles className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
      <ModuleRagBridgePanel moduleId={moduleId} variant="trail" />
    </div>
  );
};

export default ImplementationTrail;

