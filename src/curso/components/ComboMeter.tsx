import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Zap } from "lucide-react";
import { fxPing } from "@/curso/lib/feedbackFx";

/**
 * Neuro-UX Combo Meter
 * - Listens to global `ift:award` events.
 * - If two awards happen within COMBO_WINDOW_MS, combo increases.
 * - Displays a floating chain badge above the XP HUD; decays after timeout.
 */

const COMBO_WINDOW_MS = 60_000; // 60s chain window
const DECAY_MS = 6_000; // hide UI after 6s idle

const tierFor = (combo: number) => {
  if (combo >= 8) return { label: "LEGENDÁRIO", color: "from-fuchsia-500 to-rose-500", mult: 2 };
  if (combo >= 5) return { label: "EM CHAMAS", color: "from-orange-500 to-amber-500", mult: 1.5 };
  if (combo >= 3) return { label: "SEQUÊNCIA", color: "from-primary to-cyan-500", mult: 1.25 };
  return { label: "COMBO", color: "from-emerald-500 to-primary", mult: 1 };
};

const ComboMeter = () => {
  const [combo, setCombo] = useState(0);
  const [visible, setVisible] = useState(false);
  const lastAt = useRef<number>(0);
  const hideTimer = useRef<number | null>(null);

  useEffect(() => {
    const onAward = () => {
      const now = Date.now();
      const withinChain = now - lastAt.current <= COMBO_WINDOW_MS;
      lastAt.current = now;
      setCombo((c) => {
        const next = withinChain ? c + 1 : 1;
        if (next >= 2) {
          fxPing();
          setVisible(true);
        }
        return next;
      });
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
      hideTimer.current = window.setTimeout(() => {
        setVisible(false);
        setCombo(0);
      }, DECAY_MS);
    };
    window.addEventListener("ift:award", onAward as EventListener);
    return () => {
      window.removeEventListener("ift:award", onAward as EventListener);
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    };
  }, []);

  const t = tierFor(combo);

  return (
    <AnimatePresence>
      {visible && combo >= 2 && (
        <motion.div
          key="combo"
          initial={{ opacity: 0, y: 20, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="fixed bottom-24 right-5 z-[60] pointer-events-none"
        >
          <div className={`relative rounded-2xl bg-gradient-to-br ${t.color} p-[1.5px] shadow-elevated`}>
            <div className="relative rounded-2xl bg-background/90 backdrop-blur px-3.5 py-2.5 flex items-center gap-2.5">
              <motion.div
                animate={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 1.2 }}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center shadow-md"
              >
                <Flame className="h-4 w-4 text-white" />
              </motion.div>
              <div className="leading-tight">
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-display font-black tabular-nums">×{combo}</span>
                  <span className="text-[9px] font-heading font-bold tracking-wider text-muted-foreground">
                    {t.label}
                  </span>
                </div>
                <div className="text-[10px] font-heading font-bold flex items-center gap-1 text-primary">
                  <Zap className="h-2.5 w-2.5" /> multiplicador {t.mult}×
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ComboMeter;
