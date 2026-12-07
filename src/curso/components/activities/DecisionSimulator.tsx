import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { resolveScenarios } from "@/curso/data/contentResolver";
import ModuleRagBridgePanel from "./ModuleRagBridgePanel";

interface DecisionSimulatorProps {
  moduleId: string;
}

const DecisionSimulator = ({ moduleId }: DecisionSimulatorProps) => {
  const scenarios = resolveScenarios(moduleId);
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  useEffect(() => {
    setCurrentScenario(0);
    setSelectedOption(null);
  }, [moduleId]);

  if (scenarios.length === 0) {
    return (
      <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
        <div className="p-8 text-center">
          <p className="text-muted-foreground">Nenhum cenário para este módulo.</p>
        </div>
        <ModuleRagBridgePanel moduleId={moduleId} variant="simulator" />
      </div>
    );
  }

  const scenario = scenarios[currentScenario % scenarios.length];

  const restart = () => {
    setSelectedOption(null);
    setCurrentScenario((c) => (c + 1) % scenarios.length);
  };

  return (
    <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🎮</span>
          <div>
            <h3 className="font-heading font-bold">Simulador de Decisões</h3>
            <p className="text-xs text-muted-foreground">
              Aplique o modelo PERMA+V em dilemas reais do cotidiano
            </p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <h4 className="text-lg font-display font-bold mb-3">{scenario.title}</h4>
        <p className="text-sm text-muted-foreground font-body mb-6 leading-relaxed">
          {scenario.context}
        </p>
        <div className="space-y-3">
          {scenario.options.map((opt, i) => (
            <motion.div key={i}>
              <button
                onClick={() => setSelectedOption(i)}
                disabled={selectedOption !== null}
                className={`w-full p-4 rounded-xl text-left border-2 transition-all ${
                  selectedOption === i
                    ? "border-primary bg-primary/5"
                    : selectedOption !== null
                      ? "opacity-50 border-transparent"
                      : "border-border hover:border-primary/30"
                }`}
              >
                <p className="text-sm font-heading font-semibold">{opt.text}</p>
              </button>
              {selectedOption === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-2 p-4 rounded-xl bg-accent/10 border border-accent/20"
                >
                  <p className="text-sm font-body text-foreground/80 mb-2">
                    {opt.outcome}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Lightbulb className="h-4 w-4 text-accent" />
                    <span className="text-xs font-heading font-bold text-accent">
                      {opt.perma}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-muted-foreground mt-1">
                    Scores PERMA+V: {opt.score}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
        {selectedOption !== null && (
          <Button
            onClick={restart}
            className="mt-6 rounded-full gradient-warm border-0 font-heading"
            style={{ color: "hsl(0,0%,100%)" }}
          >
            <RotateCcw className="mr-2 h-4 w-4" /> Próximo Cenário
          </Button>
        )}
      </div>
      <ModuleRagBridgePanel moduleId={moduleId} variant="simulator" />
    </div>
  );
};

export default DecisionSimulator;

