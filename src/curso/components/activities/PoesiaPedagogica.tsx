import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Feather, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { resolvePoems } from "@/curso/data/contentResolver";
import ModuleRagBridgePanel from "./ModuleRagBridgePanel";

interface PoesiaPedagogicaProps {
  moduleId: string;
}

const PoesiaPedagogica = ({ moduleId }: PoesiaPedagogicaProps) => {
  const poems = resolvePoems(moduleId);
  const [current, setCurrent] = useState(0);
  const [showReflection, setShowReflection] = useState(false);

  useEffect(() => {
    setCurrent(0);
    setShowReflection(false);
  }, [moduleId]);

  if (poems.length === 0) {
    return (
      <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
        <div className="p-8 text-center">
          <p className="text-muted-foreground">Nenhuma poesia para este módulo.</p>
        </div>
        <ModuleRagBridgePanel moduleId={moduleId} variant="poetry" />
      </div>
    );
  }

  const poem = poems[current % poems.length];

  return (
    <div className="rounded-2xl bg-card shadow-card border border-border overflow-hidden">
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🎭</span>
          <div>
            <h3 className="font-heading font-bold">Poesia Pedagógica</h3>
            <p className="text-xs text-muted-foreground">
              Conceitos científicos transformados em versos · Codificação Dual
            </p>
          </div>
        </div>
      </div>
      <div className="p-8">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center max-w-lg mx-auto"
        >
          <Feather className="h-8 w-8 mx-auto mb-4 text-primary" />
          <h3 className="text-2xl font-display font-bold mb-1">{poem.title}</h3>
          <p className="text-xs text-muted-foreground mb-6 font-body italic">
            {poem.author}
          </p>
          <div className="space-y-1 mb-6">
            {poem.verses.map((line, i) => (
              <motion.p
                key={i}
                className={`text-base font-body leading-relaxed ${
                  line === "" ? "h-4" : "text-foreground/80"
                }`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                {line ? <em>{line}</em> : null}
              </motion.p>
            ))}
          </div>
          <p className="text-xs text-muted-foreground font-mono mb-4">
            📚 Conceito: {poem.concept}
          </p>
          {!showReflection ? (
            <Button
              onClick={() => setShowReflection(true)}
              variant="outline"
              className="rounded-full font-heading text-xs"
            >
              <Sparkles className="mr-1 h-3 w-3" /> Reflexão Guiada
            </Button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-accent/10 border border-accent/20 text-left"
            >
              <p className="text-sm font-body text-foreground/80">
                {poem.reflection}
              </p>
            </motion.div>
          )}
        </motion.div>
        {poems.length > 1 && (
          <div className="flex justify-center gap-3 mt-8">
            {poems.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setCurrent(i);
                  setShowReflection(false);
                }}
                aria-label={`Poema ${i + 1}`}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === current ? "bg-primary scale-125" : "bg-muted"
                }`}
              />
            ))}
          </div>
        )}
      </div>
      <ModuleRagBridgePanel moduleId={moduleId} variant="poetry" />
    </div>
  );
};

export default PoesiaPedagogica;

