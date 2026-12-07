import { motion } from "framer-motion";
import { BookOpen, ArrowRight } from "lucide-react";

interface FloatingCourseCTAProps {
  /** When true, renders inside the unified bottom-right stack directly above the AlegrIA dock */
  embedded?: boolean;
  onNavigate?: () => void;
}

export default function FloatingCourseCTA({
  embedded = false,
  onNavigate,
}: FloatingCourseCTAProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("modulos");
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
    onNavigate?.();
  };

  return (
    <motion.a
      href="#modulos"
      onClick={handleClick}
      aria-label="Ir para Módulos do Curso"
      className={
        embedded
          ? "group relative inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B16] rounded-2xl"
          : "fixed bottom-6 right-6 z-40 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B16] rounded-2xl"
      }
      initial={{ opacity: 0, y: 14, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.94 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Subtle warm ambient aura matching the original screenshots */}
      <div
        className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-amber-500/35 via-orange-500/20 to-emerald-500/25 blur-lg opacity-55 group-hover:opacity-85 transition-opacity duration-300 pointer-events-none"
        aria-hidden
      />

      <div className="relative flex items-center gap-2.5 sm:gap-3 pl-3 pr-3.5 sm:pl-3.5 sm:pr-4 py-2 sm:py-2.5 min-h-[44px] rounded-2xl bg-white/95 dark:bg-[#151D2F]/95 backdrop-blur-md border border-amber-600/25 dark:border-amber-400/30 shadow-[0_12px_30px_rgba(15,23,42,0.18)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.45)] group-hover:border-amber-500/55 transition-all duration-200">
        <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#D96B16] text-white flex items-center justify-center shrink-0 shadow-sm">
          <BookOpen className="w-4 h-4" />
        </span>
        <div className="flex flex-col items-start leading-none text-left">
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#64748B] dark:text-slate-400 font-semibold whitespace-nowrap">
            Ir para
          </span>
          <span className="text-xs sm:text-sm font-editorial font-semibold text-[#162033] dark:text-white mt-0.5 whitespace-nowrap">
            Módulos do Curso
          </span>
        </div>
        <ArrowRight className="w-4 h-4 text-[#D96B16] dark:text-[#F59E0B] group-hover:translate-x-0.5 transition-transform shrink-0" />
      </div>
    </motion.a>
  );
}
