import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowUp } from "lucide-react";

/**
 * Dock discreto no canto inferior esquerdo:
 * - Busca rápida (abre a paleta de comandos, útil no mobile onde não há Ctrl+K)
 * - Voltar ao topo (aparece após rolar a página)
 */
const QuickActionsDock = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-6 left-4 z-40 flex flex-col items-start gap-2">
      <AnimatePresence>
        {showTop && (
          <motion.button
            key="top"
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Voltar ao topo da página"
            className="w-11 h-11 rounded-full bg-card border border-border shadow-elevated flex items-center justify-center text-foreground hover:border-primary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-colors"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <button
        onClick={() => window.dispatchEvent(new CustomEvent("ift:command-palette"))}
        aria-label="Abrir busca rápida (Ctrl + K)"
        className="h-11 px-3 rounded-full bg-card border border-border shadow-elevated flex items-center gap-2 text-foreground hover:border-primary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-colors"
      >
        <Search className="h-4 w-4" />
        <span className="hidden sm:inline text-xs font-body text-muted-foreground">Buscar · Ctrl K</span>
      </button>
    </div>
  );
};

export default QuickActionsDock;
