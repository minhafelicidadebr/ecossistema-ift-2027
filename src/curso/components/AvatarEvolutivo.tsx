import { motion } from "framer-motion";
import { Flame, Sparkles, Crown } from "lucide-react";
import { useLabProgress } from "@/curso/hooks/useLabProgress";
import avatarAlegriaOfficial from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";

interface Props {
  userName: string;
  permaScores: { letter: string; value: number; color: string }[];
  avatarUrl?: string;
  activityCount?: number;
}

/**
 * Evolutionary user avatar — visual identity that grows with progress.
 *  - Ring: tier progress (conic gradient)
 *  - Aura: tinted by strongest PERMA+V dimension
 *  - Halo flame: streak intensity
 *  - Crown: unlocked at "Mestre" tier
 *  - Petals: bloom count = achievements milestone (xp/100)
 */
const AvatarEvolutivo = ({ userName, permaScores, avatarUrl, activityCount = 0 }: Props) => {
  const { state, tier } = useLabProgress();
  const initials = userName.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const strongest = [...permaScores].sort((a, b) => b.value - a.value)[0];
  const pct = Math.round((tier.progress || 0) * 100);
  const petals = Math.min(8, Math.floor(state.xp / 100));
  const isMaster = tier.id === "mestre";

  const ringStyle = {
    background: `conic-gradient(hsl(var(--primary)) ${pct * 3.6}deg, hsl(var(--muted)) 0deg)`,
  } as React.CSSProperties;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-elevated p-5"
    >
      {/* Aura background tinted by strongest PERMA dimension */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top, ${strongest?.color || "hsl(var(--primary))"} 0%, transparent 60%)`,
        }}
      />
      <div className="relative flex items-center gap-4">
        {/* Avatar with progress ring */}
        <div className="relative flex-shrink-0">
          {/* Tier progress ring */}
          <div className="relative w-24 h-24 rounded-full p-[3px]" style={ringStyle}>
            <div className="w-full h-full rounded-full bg-card p-1">
              <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                {avatarUrl ? (
                  <img src={avatarUrl} alt={userName} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-2xl font-display font-bold text-primary">{initials}</span>
                )}
              </div>
            </div>
          </div>

          {/* Orbiting petals — bloom with XP */}
          {Array.from({ length: petals }).map((_, i) => {
            const angle = (i / Math.max(petals, 1)) * 360;
            return (
              <motion.span
                key={i}
                className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
                style={{
                  background: permaScores[i % permaScores.length]?.color || "hsl(var(--primary))",
                  boxShadow: "0 0 8px currentColor",
                  transformOrigin: "center",
                }}
                animate={{
                  x: Math.cos((angle * Math.PI) / 180) * 52 - 4,
                  y: Math.sin((angle * Math.PI) / 180) * 52 - 4,
                }}
                transition={{ type: "spring", damping: 15, delay: i * 0.05 }}
              />
            );
          })}

          {/* Tier badge */}
          <div className="absolute -bottom-1 -right-1 w-9 h-9 rounded-full bg-card border-2 border-background flex items-center justify-center text-xl shadow-md">
            {tier.emoji}
          </div>

          {/* Streak flame halo */}
          {state.streak > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -left-1 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-orange-500 text-white text-[10px] font-bold shadow-md"
            >
              <Flame className="h-2.5 w-2.5 fill-white" /> {state.streak}
            </motion.div>
          )}

          {/* Master crown */}
          {isMaster && (
            <motion.div
              initial={{ y: -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="absolute -top-3 left-1/2 -translate-x-1/2 text-amber-500"
            >
              <Crown className="h-5 w-5 fill-amber-400" />
            </motion.div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="text-[10px] uppercase tracking-wider font-heading font-bold text-muted-foreground leading-none">
            Seu Avatar Evolutivo
          </p>
          <h3 className="font-display font-bold text-lg leading-tight truncate">{userName.split(" ")[0]}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-xs font-heading font-bold text-primary">{tier.label}</span>
            <span className="text-[10px] text-muted-foreground">· {pct}% p/ próximo</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {strongest && (
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-heading font-bold text-white shadow-sm"
                style={{ background: strongest.color }}
              >
                <Sparkles className="h-2.5 w-2.5" /> Força: {strongest.letter}
              </span>
            )}
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-heading font-bold bg-muted">
              🌸 {petals} pétala{petals === 1 ? "" : "s"}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-heading font-bold bg-muted">
              🎯 {activityCount} ativ.
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AvatarEvolutivo;
