import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Check, Gift } from "lucide-react";
import { useQuests } from "@/curso/hooks/useQuests";
import { useLabProgress } from "@/curso/hooks/useLabProgress";
import { burstConfetti } from "@/curso/lib/feedbackFx";
import { Button } from "@/components/ui/button";

const QuestsPanel = () => {
  const { quests, claim } = useQuests();
  const { award } = useLabProgress();

  const handleClaim = (id: string) => {
    const xp = claim(id);
    if (xp > 0) {
      award("quest_" + id, xp, { reason: "Missão diária" });
      burstConfetti("quest");
    }
  };

  const completed = quests.filter((q) => q.claimed).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-elevated p-4"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 via-transparent to-primary/10 pointer-events-none" />
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-md">
              <Trophy className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider font-heading font-bold text-muted-foreground leading-none">Missões de hoje</p>
              <p className="font-display font-bold text-sm leading-tight">Quests Diárias</p>
            </div>
          </div>
          <span className="text-[10px] font-heading font-bold px-2 py-1 rounded-full bg-primary/10 text-primary">
            {completed}/{quests.length}
          </span>
        </div>

        <ul className="space-y-2">
          <AnimatePresence>
            {quests.map((q) => {
              const pct = Math.min(100, (q.progress / q.goal) * 100);
              return (
                <motion.li
                  key={q.id}
                  layout
                  className={`relative rounded-xl border p-2.5 transition-all ${
                    q.claimed ? "border-emerald-500/40 bg-emerald-500/5 opacity-70" : q.done ? "border-amber-500/50 bg-amber-500/5" : "border-border bg-muted/30"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg flex-shrink-0">{q.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p className="text-xs font-heading font-semibold leading-tight truncate">{q.label}</p>
                        <span className="text-[10px] font-mono font-bold text-muted-foreground flex-shrink-0">
                          {q.progress}/{q.goal}
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${q.claimed ? "bg-emerald-500" : "bg-gradient-to-r from-amber-400 to-orange-500"}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    {q.claimed ? (
                      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center">
                        <Check className="h-4 w-4 text-white" />
                      </div>
                    ) : q.done ? (
                      <Button
                        size="sm"
                        onClick={() => handleClaim(q.id)}
                        className="h-7 px-2.5 rounded-full text-[10px] font-heading gap-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:scale-105 transition-transform"
                      >
                        <Gift className="h-3 w-3" /> +{q.xp}
                      </Button>
                    ) : (
                      <span className="text-[10px] font-mono font-bold text-muted-foreground flex-shrink-0">+{q.xp}</span>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    </motion.div>
  );
};

export default QuestsPanel;
