import { useMemo } from "react";
import { motion } from "framer-motion";
import { Trophy, Medal, ShieldCheck } from "lucide-react";
import { useLabProgress } from "@/curso/hooks/useLabProgress";
import { useAuth } from "@/curso/hooks/useAuth";

interface MilestoneRow {
  id: string;
  label: string;
  xp: number;
  streak: number;
  isYou: boolean;
}

const REFERENCE_BENCHMARKS: Omit<MilestoneRow, "isYou">[] = [
  { id: "bench-mentor", label: "Faixa Guardião do Bem-Estar", xp: 750, streak: 14 },
  { id: "bench-flow", label: "Faixa Praticante em Flow", xp: 450, streak: 7 },
  { id: "bench-explorer", label: "Faixa Explorador Científico", xp: 220, streak: 4 },
  { id: "bench-seed", label: "Faixa Semente da Felicidade", xp: 80, streak: 2 },
];

const medalFor = (rank: number) => {
  if (rank === 0) return { icon: "🥇", ring: "ring-amber-400" };
  if (rank === 1) return { icon: "🥈", ring: "ring-slate-400" };
  if (rank === 2) return { icon: "🥉", ring: "ring-orange-400" };
  return { icon: `${rank + 1}º`, ring: "ring-border" };
};

const ClassLeaderboard = () => {
  const { state } = useLabProgress();
  const { profile } = useAuth();

  const rows = useMemo<MilestoneRow[]>(() => {
    const myName = profile?.full_name ? profile.full_name.split(" ")[0] : "Você";
    const mine: MilestoneRow = {
      id: "you",
      label: `${myName} (Você)`,
      xp: state.xp,
      streak: state.streak,
      isYou: true,
    };
    return [
      ...REFERENCE_BENCHMARKS.map((b) => ({ ...b, isYou: false })),
      mine,
    ].sort((a, b) => b.xp - a.xp);
  }, [profile?.full_name, state.xp, state.streak]);

  const myRank = rows.findIndex((r) => r.isYou);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-elevated p-4"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-amber-400/10 pointer-events-none" />
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-md">
              <Trophy className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider font-heading font-bold text-muted-foreground leading-none">
                Referência de Jornada
              </p>
              <p className="font-display font-bold text-sm leading-tight">Faixas de Evolução</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-heading font-bold px-2 py-1 rounded-full bg-muted text-muted-foreground">
            <ShieldCheck className="h-3 w-3" /> LGPD
          </span>
        </div>

        {myRank >= 0 && (
          <div className="mb-3 px-3 py-2 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-between">
            <span className="text-xs font-heading font-bold text-primary flex items-center gap-1.5">
              <Medal className="h-3.5 w-3.5" /> Sua posição
            </span>
            <span className="text-sm font-display font-bold">
              #{myRank + 1} <span className="text-xs text-muted-foreground font-mono">· {state.xp} IFT</span>
            </span>
          </div>
        )}

        <ul className="space-y-1.5">
          {rows.map((r, i) => {
            const m = medalFor(i);
            return (
              <li
                key={r.id}
                className={`flex items-center gap-2.5 p-2 rounded-lg transition-colors ${
                  r.isYou ? "bg-primary/10 border border-primary/30" : "bg-muted/30"
                }`}
              >
                <span className="w-7 text-center text-sm font-bold">{m.icon}</span>
                <div
                  className={`w-8 h-8 rounded-full ring-2 ${m.ring} bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-[10px] font-bold flex-shrink-0`}
                >
                  {r.isYou ? "VC" : "★"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-heading font-semibold truncate">{r.label}</p>
                  <p className="text-[10px] text-muted-foreground flex items-center gap-2">
                    <span>{r.xp} IFT</span>
                    {r.streak > 0 && <span className="text-orange-500">🔥 {r.streak}d</span>}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="text-[10px] text-muted-foreground text-center mt-3">
          Evolução pessoal protegida por privacidade (sem exposição nominal de colegas).
        </p>
      </div>
    </motion.div>
  );
};

export default ClassLeaderboard;
