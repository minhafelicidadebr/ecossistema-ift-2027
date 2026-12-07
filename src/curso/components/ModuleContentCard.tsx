import { motion } from "framer-motion";
import { Lightbulb, FlaskConical, BookOpen, Clock } from "lucide-react";
import { axis1Modules } from "@/curso/data/axis1Content";
import { axes } from "@/curso/data/courseData";
import PremiumModuleHUD from "@/curso/components/learning/PremiumModuleHUD";

interface ModuleContentCardProps {
  selectedModule: number;
}

const axis = axes[0];

/* Parse timeline items from content like "• Name (dates) — description" */
const parseTimeline = (content: string) => {
  const lines = content.split("\n\n");
  const timelineItems: { name: string; dates: string; description: string }[] = [];
  const textParagraphs: string[] = [];

  lines.forEach(line => {
    const trimmed = line.trim();
    if (trimmed.startsWith("•") || trimmed.startsWith("-")) {
      const match = trimmed.match(/[•-]\s*(.+?)\s*\((.+?)\)\s*[—–-]\s*(.+)/);
      if (match) {
        timelineItems.push({ name: match[1].replace(/\*\*/g, ""), dates: match[2], description: match[3] });
      } else {
        textParagraphs.push(trimmed.replace(/^[•-]\s*/, ""));
      }
    } else {
      textParagraphs.push(trimmed);
    }
  });

  return { timelineItems, textParagraphs };
};

const ModuleContentCard = ({ selectedModule }: ModuleContentCardProps) => {
  const mod = axis1Modules[selectedModule];
  const { timelineItems, textParagraphs } = parseTimeline(mod.content);

  return (
    <div className="space-y-6">
      {/* Module header */}
      <motion.div
        className="p-8 rounded-2xl bg-card shadow-card border border-border overflow-hidden relative shimmer-border lift-card"
        data-module-card
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Decorative gradient blob */}
        <div
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-5"
          style={{ background: axis.color }}
        />

        <div className="flex items-start gap-5 relative z-10 mb-6">
          <motion.span
            className="text-6xl flex-shrink-0"
            initial={{ scale: 0.5, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            {mod.icon}
          </motion.span>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-heading font-bold uppercase tracking-wider text-muted-foreground">
                Módulo {selectedModule + 1} de {axis1Modules.length}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-heading font-bold">
                <Clock className="inline h-2.5 w-2.5 mr-0.5 -mt-0.5" />
                ~30 min
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold leading-snug">{mod.title}</h2>
            <p className="text-sm text-muted-foreground mt-1 font-body">{mod.subtitle}</p>
          </div>
        </div>

        {/* Color bar */}
        <div className="w-full h-1 rounded-full mb-6 animated-border" style={{ background: "hsl(var(--muted))" }}>
          <div className="h-full rounded-full gradient-warm" style={{ width: "100%" }} />
        </div>

        {/* Text paragraphs */}
        <div className="module-content space-y-4">
          {textParagraphs.filter(p => p.length > 0).map((para, i) => (
            <motion.p
              key={i}
              className="text-muted-foreground font-body leading-relaxed"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
            >
              {para.split(/\*\*(.*?)\*\*/g).map((part, k) =>
                k % 2 === 1 ? <strong key={k} className="text-foreground">{part}</strong> : part
              )}
            </motion.p>
          ))}
        </div>

        {/* Timeline */}
        {timelineItems.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center gap-2 mb-5">
              <BookOpen className="h-4 w-4 text-primary" />
              <h4 className="text-sm font-heading font-bold uppercase tracking-wider text-primary">
                Marcos Fundamentais
              </h4>
            </div>
            <div className="relative pl-6 space-y-0">
              {/* Vertical line */}
              <div className="absolute left-[11px] top-2 bottom-2 w-0.5 rounded-full" style={{ background: "linear-gradient(to bottom, hsl(var(--primary)), hsl(var(--gold)), hsl(var(--accent)))" }} />

              {timelineItems.map((item, i) => (
                <motion.div
                  key={i}
                  className="relative flex items-start gap-4 py-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  {/* Dot */}
                  <div
                    className="absolute -left-6 top-4 w-[10px] h-[10px] rounded-full border-2 z-10"
                    style={{
                      borderColor: `hsl(${18 + i * 20}, ${90 - i * 5}%, ${52 + i * 3}%)`,
                      background: "hsl(var(--card))",
                    }}
                  />
                  <div className="flex-1 ml-2 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-heading font-bold text-sm text-foreground">{item.name}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-primary/10 text-primary">{item.dates}</span>
                    </div>
                    <p className="text-xs text-muted-foreground font-body mt-0.5">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Key Insight */}
        <motion.div
          className="mt-8 p-5 rounded-xl border border-accent/20 relative overflow-hidden"
          style={{ background: "hsl(var(--accent) / 0.06)" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl opacity-20" style={{ background: "hsl(var(--accent))" }} />
          <div className="flex items-start gap-3 relative z-10">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
              <Lightbulb className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <p className="text-sm font-heading font-bold text-accent mb-1">Insight-chave</p>
              <p className="text-sm font-body text-foreground/80 leading-relaxed">{mod.keyInsight}</p>
            </div>
          </div>
        </motion.div>

        {/* Reference */}
        <motion.div
          className="mt-4 p-3 rounded-lg bg-muted/50 flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <FlaskConical className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          <p className="text-xs text-muted-foreground font-mono">{mod.reference}</p>
        </motion.div>
      </motion.div>
      <PremiumModuleHUD />
    </div>
  );
};

export default ModuleContentCard;
