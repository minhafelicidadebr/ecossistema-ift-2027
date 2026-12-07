import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, ShieldCheck, Sparkles } from "lucide-react";
import {
  computeInstitutionalAcademySummary,
  type InstitutionalAcademyInput,
} from "@/lib/youth-academy/academyEcosystemEngine";

interface InstitutionalAcademyAnalyticsCardProps extends InstitutionalAcademyInput {
  audience: "educator" | "school" | "org" | "admin";
  className?: string;
}

const AUDIENCE_COPY = {
  educator: {
    kicker: "Academia da Felicidade · Adoção Pedagógica da Turma",
    title: "Distribuição das 4 Estações & Roteiro Sugerido (10 min)",
    subtitle:
      "Integração estatística das práticas curtas, GameLabs, Arena PERMA+V e Cinema TED conectada às competências BNCC 2, 6, 8, 9 e 10.",
  },
  school: {
    kicker: "Academia da Felicidade · Impacto Formativo da Escola (LGPD Art. 14)",
    title: "Cobertura Agregada de Práticas, FIB, ODS & BNCC",
    subtitle:
      "Leitura estritamente agregada por escola sem exposição individual de estudantes — mede uso e diversidade das 4 estações.",
  },
  org: {
    kicker: "Academia da Felicidade · Visão Agregada da Rede",
    title: "Engajamento Unificado no Ecossistema de Aprendizagem",
    subtitle:
      "Consolida adesão às 13 ferramentas práticas, 8 GameLabs, 6 pilares PERMA+V e 45 TEDs em PT-BR com supressão automática para n < 5.",
  },
  admin: {
    kicker: "Ecossistema Academia da Felicidade · Saúde Pedagógica Unificada",
    title: "Inventário Auditado PAA v2.0 & Distribuição de Estações",
    subtitle:
      "Motor estatístico único integrando 13 Ferramentas Práticas, 8 GameLabs Científicos, 6 Pilares PERMA+V e 45 Palestras TED.",
  },
} as const;

export default function InstitutionalAcademyAnalyticsCard({
  audience,
  sampleSize,
  minimumSample = 5,
  activityDistribution,
  className = "",
}: InstitutionalAcademyAnalyticsCardProps) {
  const copy = AUDIENCE_COPY[audience];
  const summary = computeInstitutionalAcademySummary({
    sampleSize,
    minimumSample,
    activityDistribution,
  });

  return (
    <section
      aria-label={copy.title}
      className={`rounded-2xl bg-card border border-border overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="h-[3px] w-full"
        style={{ background: "linear-gradient(90deg, #D96B16, #F59E0B, #0F766E)" }}
      />
      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#D96B16]" aria-hidden="true" />
              <span>{copy.kicker}</span>
            </p>
            <h2 className="font-editorial text-xl font-semibold text-foreground leading-snug">
              {copy.title}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
              {copy.subtitle}
            </p>
          </div>
          <Link
            to="/academia-felicidade"
            className="self-start min-h-[38px] px-3.5 rounded-xl border border-border bg-muted/50 hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <span>Abrir Academia</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {summary.suppressed ? (
          <div className="rounded-xl bg-muted/50 border border-border p-4 flex items-start gap-3">
            <ShieldCheck
              className="w-5 h-5 text-[#0F766E] dark:text-[#5EEAD4] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="text-xs font-semibold text-foreground">
                Proteção de privacidade ativa (amostra &lt; {summary.minimumSample})
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {summary.suppressionNotice}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {summary.stationBreakdown.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-muted/40 border border-border/80 p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-foreground">{item.label}</span>
                  <span className="font-mono text-xs font-bold tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                    {item.sharePercent}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#D96B16] to-[#0F766E]"
                    style={{ width: `${Math.max(8, item.sharePercent)}%` }}
                  />
                </div>
                <p className="font-mono text-[11px] tabular-nums text-muted-foreground">
                  {item.count} registro(s) agregado(s)
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Recommended 10-Min Classroom Script / Next Institutional Action */}
        <div className="rounded-xl bg-muted/40 border border-[#D96B16]/30 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-semibold text-[#D96B16] dark:text-[#FBBF24] inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                Próxima Ação Sugerida ({summary.recommendedClassroomScript.duration}) ·{" "}
                {summary.recommendedClassroomScript.bnccFocus}
              </span>
            </p>
            <p className="text-sm font-semibold text-foreground">
              {summary.recommendedClassroomScript.title}
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {summary.recommendedClassroomScript.rationale}
            </p>
          </div>
          <Link
            to={summary.recommendedClassroomScript.actionRoute}
            className="self-start md:self-center min-h-[40px] px-4 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Visualizar dinâmica</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
