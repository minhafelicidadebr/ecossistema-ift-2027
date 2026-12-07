import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Compass, FileDown, FileText, Trash2, BookOpen, Wand2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { downloadBrandedReport, BRAND } from "@/curso/utils/brandedPdfGenerator";
import { permaFramework } from "@/curso/data/courseData";
import avatarAlegria from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";

interface CoachInput {
  userName: string;
  points: number;
  streak: number;
  permaScores: { letter: string; value: number; color: string }[];
  activityCount: number;
}

/* ───────── AI Coach Panel ───────── */
export const AICoachPanel = ({ userName, points, streak, permaScores, activityCount }: CoachInput) => {
  const insight = useMemo(() => {
    const valid = permaScores.filter(s => s.value > 0);
    if (valid.length === 0) {
      return {
        headline: `Vamos começar, ${userName}?`,
        body: "Faça sua primeira autoavaliação PERMA+V para que eu possa sugerir o caminho mais potente para o seu florescimento.",
        cta: { label: "Iniciar avaliação", to: "/ciencia-da-felicidade/eixo-1/aprender" },
      };
    }
    const lowest = valid.reduce((a, b) => (a.value < b.value ? a : b));
    const highest = valid.reduce((a, b) => (a.value > b.value ? a : b));
    const dim = permaFramework.find(d => d.letter === lowest.letter);
    return {
      headline: `Sua força é ${highest.letter} (${highest.value}%). Hora de cultivar ${lowest.letter}.`,
      body: `Ciência aplicada: pesquisas em Psicologia Positiva mostram que micro-práticas direcionadas ao pilar mais frágil produzem o maior ganho em bem-estar global. Sugiro 1 atividade focada em ${dim?.pt ?? lowest.letter} hoje. Sua sequência de ${streak} dias mostra que você está pronto para dar o próximo passo.`,
      cta: { label: `Praticar ${dim?.pt ?? lowest.letter}`, to: "/ciencia-da-felicidade/curso" },
    };
  }, [permaScores, userName, streak]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative p-5 rounded-2xl border border-border overflow-hidden"
      style={{ background: "linear-gradient(135deg, hsl(var(--primary) / 0.06), hsl(var(--secondary) / 0.04), transparent)" }}
    >
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-20" style={{ background: "hsl(var(--primary))" }} />
      <div className="relative flex items-start gap-3">
        <img src={avatarAlegria} alt="AlegrIA" className="w-12 h-12 rounded-full border-2 border-primary/30 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary inline-flex items-center gap-1">
              <Compass className="h-3 w-3" /> AlegrIA · Coach Narrativo
            </span>
          </div>
          <h3 className="font-display font-bold text-sm leading-snug mb-2">{insight.headline}</h3>
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">{insight.body}</p>
          <Link to={insight.cta.to}>
            <Button size="sm" className="rounded-full text-xs gap-1.5 h-8">
              <Wand2 className="h-3.5 w-3.5" /> {insight.cta.label}
            </Button>
          </Link>
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-border/50 grid grid-cols-3 gap-2 text-center">
        <div><p className="text-base font-display font-bold text-primary">{points}</p><p className="text-[9px] uppercase tracking-wider text-muted-foreground">IFT</p></div>
        <div><p className="text-base font-display font-bold text-secondary">{streak}d</p><p className="text-[9px] uppercase tracking-wider text-muted-foreground">Sequência</p></div>
        <div><p className="text-base font-display font-bold text-accent">{activityCount}</p><p className="text-[9px] uppercase tracking-wider text-muted-foreground">Atividades</p></div>
      </div>
    </motion.div>
  );
};

/* ───────── PDF Library ───────── */
interface LibItem { id: string; title: string; userName: string; createdAt: string; }

export const PDFReportLibrary = ({ userName, points, streak, permaScores, activityCount }: CoachInput) => {
  const [items, setItems] = useState<LibItem[]>([]);

  const refresh = () => {
    try {
      const list = JSON.parse(localStorage.getItem("ift-pdf-library-v1") || "[]");
      setItems(list);
    } catch { setItems([]); }
  };

  useEffect(() => { refresh(); }, []);

  const generateProgressReport = () => {
    const valid = permaScores.filter(s => s.value > 0);
    const mean = valid.length ? Math.round(valid.reduce((a, s) => a + s.value, 0) / valid.length) : 0;
    const radarRows = permaScores.map(s => {
      const dim = permaFramework.find(d => d.letter === s.letter);
      return `<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid #f0f0f0">
        <div style="width:36px;height:36px;border-radius:50%;background:${s.color};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-family:'Playfair Display',serif">${s.letter}</div>
        <div style="flex:1">
          <div style="font-weight:700;font-size:13px">${dim?.pt ?? s.letter}</div>
          <div style="height:6px;background:#f0f0f0;border-radius:4px;margin-top:4px;overflow:hidden">
            <div style="height:100%;width:${s.value}%;background:${s.color};border-radius:4px"></div>
          </div>
        </div>
        <div style="font-family:'JetBrains Mono',monospace;font-weight:700;color:${s.color};min-width:48px;text-align:right">${s.value}%</div>
      </div>`;
    }).join("");

    downloadBrandedReport({
      title: "Relatório de Florescimento Pessoal",
      subtitle: "Diagnóstico PERMA+V · Trilha de Aprendizagem",
      userName,
      intro: `Olá <strong>${userName}</strong>, este relatório consolida sua jornada na plataforma <strong>${BRAND.name}</strong>. Os dados aqui apresentados refletem suas práticas, autoavaliações e progresso pedagógico — fundamentados na Psicologia Positiva (Seligman, 2011) e na Ciência da Aprendizagem aplicada.`,
      sections: [
        {
          title: "Visão Geral",
          emoji: "📊",
          html: `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
            ${[["Pontos IFT", points], ["Sequência", `${streak}d`], ["Atividades", activityCount], ["Média PERMA+V", `${mean}%`]].map(([l, v]) => `
              <div style="padding:16px;border-radius:12px;background:linear-gradient(135deg,${BRAND.colors.primary}10,${BRAND.colors.secondary}08);text-align:center">
                <div style="font-family:'JetBrains Mono',monospace;font-size:24px;font-weight:800;color:${BRAND.colors.primary}">${v}</div>
                <div style="font-size:10px;text-transform:uppercase;letter-spacing:1.5px;color:#888;margin-top:4px;font-weight:700">${l}</div>
              </div>`).join("")}
          </div>`,
        },
        { title: "Perfil PERMA+V", emoji: "🧭", html: radarRows || "<p style='color:#888'>Complete sua avaliação para visualizar o perfil.</p>" },
        {
          title: "Recomendação Pedagógica",
          emoji: "💡",
          html: `<p style="line-height:1.8">Com base na metodologia ativa e nos princípios de prática espaçada (Ebbinghaus), recomenda-se priorizar a dimensão de menor pontuação por meio de micro-hábitos diários (5–10 min) — abordagem validada por Lally et al. (2010). Mantenha a sequência: cada dia consecutivo aumenta em ~2% a probabilidade de consolidação a longo prazo.</p>`,
        },
      ],
    });
    setTimeout(refresh, 250);
  };

  const clearLibrary = () => {
    localStorage.removeItem("ift-pdf-library-v1");
    setItems([]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-5 rounded-2xl bg-card shadow-card border border-border"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-heading font-bold text-sm flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-primary" /> Biblioteca de Relatórios
        </h3>
        {items.length > 0 && (
          <button onClick={clearLibrary} className="text-[10px] text-muted-foreground hover:text-destructive inline-flex items-center gap-1">
            <Trash2 className="h-3 w-3" /> limpar
          </button>
        )}
      </div>

      <Button onClick={generateProgressReport} className="w-full rounded-xl gap-2 mb-3 h-10">
        <FileDown className="h-4 w-4" /> Gerar Relatório com Identidade IFT
      </Button>

      {items.length === 0 ? (
        <p className="text-[11px] text-muted-foreground text-center py-3">
          Nenhum relatório gerado ainda. Crie o primeiro para registrar sua trilha.
        </p>
      ) : (
        <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
          {items.map(it => (
            <div key={it.id} className="flex items-center gap-2 p-2 rounded-lg bg-muted/40">
              <FileText className="h-3.5 w-3.5 text-primary flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-heading font-semibold truncate">{it.title}</p>
                <p className="text-[9px] text-muted-foreground font-mono">{new Date(it.createdAt).toLocaleString("pt-BR")}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-[9px] text-muted-foreground text-center mt-3 leading-relaxed">
        Documentos com marca, endereço e telefone oficiais do {BRAND.name}.
      </p>
    </motion.div>
  );
};
