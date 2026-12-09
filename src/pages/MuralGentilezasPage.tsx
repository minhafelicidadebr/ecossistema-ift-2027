import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";
import InstituteLogo from "@/components/InstituteLogo";
import DarkModeToggle from "@/components/DarkModeToggle";
import { ClassKudosMuralPanel } from "@/components/kudos/ClassKudosMuralPanel";

export default function MuralGentilezasPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0D1321] text-[#162033] dark:text-slate-100 font-ui flex flex-col">
      <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-[#111622]/95 backdrop-blur-md border-b border-[#EAE2D0] dark:border-slate-800">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link to="/" className="shrink-0" aria-label="Voltar ao portal inicial">
              <InstituteLogo size="sm" />
            </Link>
            <span className="h-5 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF] truncate hidden sm:inline">
              Mural de Gentilezas · Kudos da Turma
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/ciencia-do-bem-estar"
              className="min-h-[38px] px-3 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ciência do Bem-Estar</span>
            </Link>
            <Link
              to="/provinha-da-alegria"
              className="min-h-[38px] px-3 rounded-lg bg-[#EFFCFC] dark:bg-teal-950/30 border border-[#0B6E75]/30 text-xs font-bold text-[#0B6E75] dark:text-[#2DD4BF] inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Provinha &amp; Roleta</span>
            </Link>
            <DarkModeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-28 sm:pb-32">
        <ClassKudosMuralPanel />
      </main>
    </div>
  );
}
