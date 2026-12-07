import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Swords, MessageSquare, Lightbulb, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { resolveDebates } from "@/curso/data/contentResolver";
import ModuleRagBridgePanel from "./ModuleRagBridgePanel";

interface DebateArenaProps {
  moduleId: string;
}

const DebateArena = ({ moduleId }: DebateArenaProps) => {
  const debates = resolveDebates(moduleId);
  const [currentDebate, setCurrentDebate] = useState(0);
  const [userArgument, setUserArgument] = useState("");
  const [showSynthesis, setShowSynthesis] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setCurrentDebate(0);
    setUserArgument("");
    setShowSynthesis(false);
    setSubmitted(false);
  }, [moduleId]);

  if (debates.length === 0) {
    return (
      <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
        <div className="p-8 text-center">
          <p className="text-muted-foreground">Nenhum debate para este módulo.</p>
        </div>
        <ModuleRagBridgePanel moduleId={moduleId} variant="debate" />
      </div>
    );
  }

  const debate = debates[currentDebate % debates.length];

  const handleSubmit = () => {
    if (userArgument.trim()) {
      setSubmitted(true);
      setShowSynthesis(true);
    }
  };
  const nextDebate = () => {
    setCurrentDebate((c) => (c + 1) % debates.length);
    setUserArgument("");
    setShowSynthesis(false);
    setSubmitted(false);
  };

  return (
    <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-3">
          <span className="text-2xl">⚔️</span>
          <div>
            <h3 className="font-heading font-bold">Arena de Debate</h3>
            <p className="text-xs text-muted-foreground">
              Pensamento crítico baseado em evidências científicas
            </p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <h4 className="text-xl font-display font-bold mb-2">{debate.topic}</h4>
        <p className="text-sm text-muted-foreground font-body mb-6">
          {debate.context}
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {debate.positions.map((pos, i) => (
            <motion.div
              key={i}
              className="p-4 rounded-xl border border-border"
              initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Swords className="h-4 w-4 text-primary" />
                <p className="text-sm font-heading font-bold">{pos.side}</p>
              </div>
              <p className="text-xs text-muted-foreground font-body">
                {pos.argument}
              </p>
            </motion.div>
          ))}
        </div>
        <div className="mb-4">
          <label className="text-sm font-heading font-semibold mb-2 flex items-center gap-2">
            <MessageSquare className="h-4 w-4" /> Seu argumento
          </label>
          <textarea
            value={userArgument}
            onChange={(e) => setUserArgument(e.target.value)}
            placeholder="Apresente seu argumento fundamentado. Cite estudos e evidências científicas do módulo quando possível..."
            rows={4}
            disabled={submitted}
            className="w-full p-4 rounded-xl bg-muted text-sm font-body outline-none focus:ring-2 focus:ring-primary/30 resize-none disabled:opacity-50"
          />
        </div>
        {!submitted ? (
          <Button
            onClick={handleSubmit}
            disabled={!userArgument.trim()}
            className="rounded-full gradient-warm border-0 font-heading"
            style={{ color: "hsl(0,0%,100%)" }}
          >
            <Send className="mr-2 h-4 w-4" /> Submeter Argumento
          </Button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {showSynthesis && (
              <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="h-4 w-4 text-accent" />
                  <p className="text-sm font-heading font-bold text-accent">
                    Síntese Científica
                  </p>
                </div>
                <p className="text-sm font-body text-foreground/80">
                  {debate.synthesis}
                </p>
              </div>
            )}
            <Button
              onClick={nextDebate}
              variant="outline"
              className="rounded-full font-heading text-xs"
            >
              Próximo Debate <Swords className="ml-2 h-3 w-3" />
            </Button>
          </motion.div>
        )}
      </div>
      <ModuleRagBridgePanel moduleId={moduleId} variant="debate" />
    </div>
  );
};

export default DebateArena;

