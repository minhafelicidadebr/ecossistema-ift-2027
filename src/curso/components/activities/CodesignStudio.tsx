import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { permaFramework } from "@/curso/data/courseData";
import { toast } from "sonner";
import ModuleRagBridgePanel from "./ModuleRagBridgePanel";

interface CodesignStudioProps {
  moduleId: string;
}

const CodesignStudio = ({ moduleId }: CodesignStudioProps) => {
  const [plan, setPlan] = useState<
    Record<string, { goal: string; action: string; metric: string }>
  >({});

  const updatePlan = (letter: string, field: string, value: string) => {
    setPlan((p) => ({
      ...p,
      [letter]: {
        ...(p[letter] || { goal: "", action: "", metric: "" }),
        [field]: value,
      },
    }));
  };

  const filledCount = Object.values(plan).filter(
    (p) => p.goal.trim() && p.action.trim() && p.metric.trim()
  ).length;

  const handleSave = () => {
    try {
      localStorage.setItem(
        `codesign-plan-${moduleId}`,
        JSON.stringify({ updatedAt: new Date().toISOString(), plan })
      );
    } catch {
      // Ignore storage quota errors
    }
    toast.success("Plano de Florescimento salvo (+150 IFT)", {
      description:
        "Suas 6 dimensões PERMA+V foram registradas com âncoras de transferência real.",
    });
  };

  return (
    <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏗️</span>
          <div>
            <h3 className="font-heading font-bold">Estúdio de Co-design</h3>
            <p className="text-xs text-muted-foreground tabular-nums">
              Crie seu Plano de Florescimento PERMA+V · {filledCount}/6 dimensões
            </p>
          </div>
        </div>
      </div>
      <div className="p-5 space-y-4 max-h-[600px] overflow-y-auto">
        {permaFramework.map((dim) => (
          <motion.div
            key={dim.letter}
            className="p-4 rounded-xl border border-border"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                style={{ background: dim.color, color: "hsl(0,0%,100%)" }}
              >
                {dim.letter}
              </div>
              <div>
                <p className="text-sm font-heading font-bold">{dim.pt}</p>
                <p className="text-xs text-muted-foreground">
                  {dim.description}
                </p>
              </div>
            </div>
            <div className="grid gap-2">
              <input
                value={plan[dim.letter]?.goal || ""}
                onChange={(e) => updatePlan(dim.letter, "goal", e.target.value)}
                placeholder={`Meu objetivo para ${dim.pt}...`}
                className="w-full px-3 py-2 rounded-lg bg-muted text-xs font-body outline-none focus:ring-2 focus:ring-primary/30"
              />
              <input
                value={plan[dim.letter]?.action || ""}
                onChange={(e) =>
                  updatePlan(dim.letter, "action", e.target.value)
                }
                placeholder="Ação concreta que vou tomar..."
                className="w-full px-3 py-2 rounded-lg bg-muted text-xs font-body outline-none focus:ring-2 focus:ring-primary/30"
              />
              <input
                value={plan[dim.letter]?.metric || ""}
                onChange={(e) =>
                  updatePlan(dim.letter, "metric", e.target.value)
                }
                placeholder="Como vou medir (métrica)..."
                className="w-full px-3 py-2 rounded-lg bg-muted text-xs font-body outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </motion.div>
        ))}
      </div>
      <div className="p-5 border-t border-border">
        <Button
          onClick={handleSave}
          disabled={filledCount < 6}
          className="w-full rounded-full gradient-warm border-0 font-heading"
          style={{ color: "hsl(0,0%,100%)" }}
        >
          <Sparkles className="mr-2 h-4 w-4" />
          {filledCount < 6
            ? `Complete ${6 - filledCount} dimensão(ões) restante(s)`
            : "Salvar Plano de Florescimento (+150 IFT)"}
        </Button>
      </div>
      <ModuleRagBridgePanel moduleId={moduleId} variant="codesign" />
    </div>
  );
};

export default CodesignStudio;

