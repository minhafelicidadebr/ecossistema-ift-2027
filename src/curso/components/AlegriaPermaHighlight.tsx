import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  MessageCircle,
  ShieldCheck,
  Target,
  TrendingDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import avatarAlegriaOfficial from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";
import { permaFramework } from "@/curso/data/courseData";

interface AlegriaPermaHighlightProps {
  axisId: number;
  permaScores: { dimension: string; name: string; score: number }[] | null;
  onStartPerma?: () => void;
  onChatClick?: () => void;
}

const PERMA_COLORS: Record<string, string> = {
  P: "#D97706",
  E: "#EA580C",
  R: "#DC2626",
  M: "#0F766E",
  A: "#2563EB",
  V: "#7C3AED",
};

const PERMA_TO_AXIS: Record<string, { axis: number; label: string }> = {
  P: { axis: 1, label: "Ciência da Felicidade" },
  E: { axis: 3, label: "Flow & Engajamento" },
  R: { axis: 4, label: "Relacionamentos" },
  M: { axis: 5, label: "Significado & Propósito" },
  A: { axis: 6, label: "Conquistas" },
  V: { axis: 7, label: "Vitalidade" },
};

const AlegriaPermaHighlight = ({
  axisId,
  permaScores,
  onStartPerma,
  onChatClick,
}: AlegriaPermaHighlightProps) => {
  const scores = permaFramework.map((d) => {
    const entry = permaScores?.find((s) => s.dimension === d.letter);
    return {
      letter: d.letter,
      name: d.pt,
      value: entry?.score ?? 0,
      color: PERMA_COLORS[d.letter] || "#0F766E",
    };
  });

  const weakest =
    permaScores && permaScores.length > 0
      ? [...scores].sort((a, b) => a.value - b.value)[0]
      : null;
  const nba = weakest && PERMA_TO_AXIS[weakest.letter];

  return (
    <div className="space-y-4">
      <div className="grid lg:grid-cols-2 gap-4">
        {/* AlegrIA Official Editorial Card */}
        <div className="rounded-2xl border border-border bg-card p-5 flex items-center gap-4">
          <img
            src={avatarAlegriaOfficial}
            alt="AlegrIA — Mentora IA da Formação em Ciência da Felicidade"
            className="w-20 h-20 md:w-24 md:h-24 rounded-2xl object-cover border border-border shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1 min-w-0">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              Mentora Científica · Eixo 0{axisId}
            </p>
            <h2 className="font-editorial font-semibold text-xl md:text-2xl text-foreground leading-tight mt-0.5">
              AlegrIA
            </h2>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              Mentoria guiada com base científica verificada, exemplos práticos e acompanhamento do perfil PERMA+V.
            </p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {onChatClick ? (
                <Button
                  onClick={onChatClick}
                  size="sm"
                  className="rounded-xl gap-1.5 min-h-[36px] text-xs font-semibold"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Abrir Mentoria
                </Button>
              ) : (
                <Link to={`/ciencia-da-felicidade/eixo-${axisId}/aprender?atividade=chatbot_ia`}>
                  <Button
                    size="sm"
                    className="rounded-xl gap-1.5 min-h-[36px] text-xs font-semibold"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Abrir Mentoria
                  </Button>
                </Link>
              )}
              <Link to="/ciencia-da-felicidade/curso">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-xl gap-1.5 min-h-[36px] text-xs font-semibold"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  7 Eixos
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* PERMA+V Profile Card */}
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Diagnóstico Individual
              </p>
              <h3 className="font-editorial font-semibold text-lg text-foreground flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" aria-hidden="true" />
                Perfil PERMA+V
              </h3>
            </div>
            <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
              <BarChart3 className="h-4 w-4 text-primary" aria-hidden="true" />
            </div>
          </div>

          <div className="grid grid-cols-6 gap-1.5 mb-3">
            {scores.map((s) => (
              <div key={s.letter} className="text-center">
                <div
                  className="w-full aspect-square rounded-lg flex flex-col items-center justify-center font-bold text-white"
                  style={{ backgroundColor: s.color }}
                >
                  <span className="text-sm">{s.letter}</span>
                  <span className="text-[9px] font-mono tabular-nums opacity-95">
                    {s.value}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 mb-3.5">
            {scores.map((s) => (
              <div key={s.letter} className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-bold w-3" style={{ color: s.color }}>
                  {s.letter}
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ backgroundColor: s.color, width: `${s.value}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] tabular-nums text-muted-foreground w-7 text-right">
                  {s.value}%
                </span>
              </div>
            ))}
          </div>

          {onStartPerma ? (
            <Button
              onClick={onStartPerma}
              className="w-full rounded-xl min-h-[38px] text-xs font-semibold gap-1.5"
            >
              <Target className="h-3.5 w-3.5" aria-hidden="true" />
              {permaScores ? "Refazer Avaliação PERMA+V" : "Fazer Avaliação PERMA+V"}
            </Button>
          ) : (
            <Link to={`/ciencia-da-felicidade/eixo-${axisId}/aprender?atividade=perma`}>
              <Button className="w-full rounded-xl min-h-[38px] text-xs font-semibold gap-1.5">
                <Target className="h-3.5 w-3.5" aria-hidden="true" />
                {permaScores ? "Refazer Avaliação PERMA+V" : "Fazer Avaliação PERMA+V"}
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Next-Best-Action recommendation */}
      {nba && nba.axis !== axisId && weakest && (
        <div className="rounded-xl border border-border bg-muted/40 p-3.5 flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white"
            style={{ backgroundColor: weakest.color }}
          >
            <TrendingDown className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Recomendação adaptativa · AlegrIA
            </p>
            <p className="text-xs sm:text-sm font-semibold text-foreground leading-snug">
              Seu pilar <span style={{ color: weakest.color }}>{weakest.name}</span> está em{" "}
              <span className="font-mono tabular-nums">{weakest.value}%</span> — aprofunde no Eixo 0
              {nba.axis}: {nba.label}
            </p>
          </div>
          <Link to={`/ciencia-da-felicidade/eixo-${nba.axis}/aprender`} className="shrink-0">
            <Button size="sm" variant="outline" className="rounded-xl min-h-[36px] text-xs gap-1">
              Explorar
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default AlegriaPermaHighlight;
