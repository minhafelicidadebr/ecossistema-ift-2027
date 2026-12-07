import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  FileDown,
  HeartHandshake,
  Loader2,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import InstituteLogo from "@/components/InstituteLogo";
import {
  INSTITUTE_BRAND,
  NON_CLINICAL_ESCALATION_NOTE,
  PERMA_METHODOLOGICAL_CREDIT,
  PERMA_ORDER,
  ZONE_LABELS,
  type PermaAssessmentResult,
  type PermaDimensionKey,
} from "@/lib/perma-assessment";
import { PERMA_SEVEN_DAY_PROTOCOLS } from "@/lib/knowledge";
import { downloadPermaPdfReport } from "@/lib/perma-pdf-report";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";

interface PermaResultsModalProps {
  open: boolean;
  result: PermaAssessmentResult | null;
  reducedMotion?: boolean;
  onClose: () => void;
  onRetake: () => void;
}

export default function PermaResultsModal({
  open,
  result,
  reducedMotion = false,
  onClose,
  onRetake,
}: PermaResultsModalProps) {
  const [expandedPillar, setExpandedPillar] = useState<PermaDimensionKey | null>(null);
  const [selectedProtocolPillar, setSelectedProtocolPillar] = useState<PermaDimensionKey | null>(null);
  const [completedDays, setCompletedDays] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem("perma_7day_progress_v1");
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [pdfDone, setPdfDone] = useState(false);
  const [displayScore, setDisplayScore] = useState(0);

  const toggleProtocolDay = (pillar: PermaDimensionKey, day: number) => {
    const key = `${pillar}-${day}`;
    setCompletedDays((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem("perma_7day_progress_v1", JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  // Close on Escape & prevent background scroll
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  // Smooth animated counter for overall PERMA+V score
  useEffect(() => {
    if (!open || !result) return;
    if (reducedMotion) {
      setDisplayScore(result.overallScore);
      return;
    }
    let frame = 0;
    const target = result.overallScore;
    const totalFrames = 28;
    const tick = () => {
      frame += 1;
      const eased = 1 - Math.pow(1 - frame / totalFrames, 3);
      setDisplayScore(Math.round(target * eased));
      if (frame < totalFrames) {
        requestAnimationFrame(tick);
      }
    };
    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open, result, reducedMotion]);

  if (!open || !result) return null;

  const zoneInfo = ZONE_LABELS[result.overallZone];
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (result.overallScore / 100) * circumference;

  const radarData = result.dimensions.map((d) => ({
    subject: `${d.key} · ${d.meta.label.split(" ")[0]}`,
    fullLabel: d.meta.label,
    score: d.score,
    benchmark: 70,
  }));

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    setPdfDone(false);
    try {
      await downloadPermaPdfReport(result);
      setPdfDone(true);
      setTimeout(() => setPdfDone(false), 3500);
    } finally {
      setDownloadingPdf(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Olá equipe do Instituto Felicidade para Todos! Sou ${result.participantName} e acabei de responder à Pesquisa de Bem-Estar Estudantil (versão simplificada inspirada no modelo PERMA — Martin Seligman, 2011) no portal Minha Felicidade (índice geral: ${result.overallScore}%, foco em ${result.priorities[0]?.meta.label}). Quero conversar sobre os programas e próximos passos.`,
  );
  const whatsappUrl = `https://wa.me/${INSTITUTE_BRAND.whatsappNumber}?text=${whatsappText}`;

  const handleAskAlegria = () => {
    onClose();
    const summaryLine = result.dimensions
      .map((d) => `${d.key} (${d.meta.label}): ${d.score}%`)
      .join(", ");
    openGlobalAlegriaChat({
      prompt: `Olá AlegrIA! Meu nome é ${result.firstName}. Acabei de concluir meu Mapa PERMA+V com índice geral ${result.overallScore}% (${summaryLine}). Meu ponto de maior ganho é ${result.priorities[0]?.meta.label}. Monte um mini-ritual de 5 minutos por dia conectado aos módulos e eixos da plataforma.`,
      tab: "pagina",
    });
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[70] flex items-center justify-center p-2 sm:p-4 lg:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="perma-dashboard-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
          aria-hidden="true"
        />

        {/* Modal Container */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl max-h-[92vh] rounded-2xl bg-white dark:bg-[#111622] border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Sticky Institutional Header Bar */}
          <div className="shrink-0 bg-[#0F172A] text-white px-5 sm:px-7 py-4 border-b border-white/10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <InstituteLogo variant="dark" size="sm" />
              <span className="h-5 w-px bg-white/20 hidden sm:block" aria-hidden="true" />
              <div className="hidden sm:block min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5EEAD4] truncate">
                  {PERMA_METHODOLOGICAL_CREDIT.title} · Inspirada no Modelo PERMA
                </p>
                <p className="text-xs text-slate-300 truncate">
                  Mapa exclusivo de {result.participantName}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={downloadingPdf}
                className="min-h-[40px] px-3.5 sm:px-4 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap disabled:opacity-70"
              >
                {downloadingPdf ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : pdfDone ? (
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <FileDown className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {downloadingPdf
                    ? "Gerando PDF..."
                    : pdfDone
                      ? "PDF baixado"
                      : "Baixar PDF Oficial"}
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar dashboard de resultados"
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable Dashboard Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 lg:p-8 space-y-8">
            {/* 1. Intimate Personal Narrative Header */}
            <section className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#0F766E] dark:text-[#2DD4BF]">
                <span className="uppercase tracking-[0.14em] font-semibold">
                  Devolutiva Personalizada · {result.firstName}
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  Retrato das últimas 2 semanas · {result.itemCount} itens (
                  {result.mode === "completo" ? "Diagnóstico Completo" : "Modo Express"})
                </span>
              </div>
              <h2
                id="perma-dashboard-title"
                className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white leading-tight [text-wrap:balance]"
              >
                {result.intimateHeadline}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                {result.intimateNarrative}
              </p>
            </section>

            {/* 2. Data Visualization Showcase: Animated Circular Index + Animated RadarChart */}
            <section
              aria-label="Gráficos animados do resultado PERMA+V"
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
            >
              {/* Left: Circular Index Gauge + Key Strengths & Focus */}
              <div className="lg:col-span-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                    Índice Geral PERMA+V
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-md border text-[11px] font-semibold ${zoneInfo.badgeClass}`}
                  >
                    {zoneInfo.label}
                  </span>
                </div>

                {/* Animated SVG Ring */}
                <div className="flex items-center justify-center py-2">
                  <div className="relative w-40 h-40 flex items-center justify-center">
                    <svg
                      className="w-40 h-40 -rotate-90"
                      viewBox="0 0 140 140"
                      aria-hidden="true"
                    >
                      <circle
                        cx="70"
                        cy="70"
                        r={radius}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="12"
                        className="text-slate-200 dark:text-slate-800"
                      />
                      <motion.circle
                        cx="70"
                        cy="70"
                        r={radius}
                        fill="none"
                        stroke={zoneInfo.hex}
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{
                          strokeDashoffset: reducedMotion ? strokeDashoffset : circumference,
                        }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-mono text-4xl font-bold tabular-nums text-slate-900 dark:text-white">
                        {displayScore}%
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
                        escala 0–100
                      </span>
                    </div>
                  </div>
                </div>

                {/* Legend of zones + quick highlight */}
                <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-slate-400">Maior fortaleza:</span>
                    <strong className="text-emerald-700 dark:text-emerald-400 font-semibold tabular-nums">
                      {result.strengths[0].meta.label} ({result.strengths[0].score}%)
                    </strong>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-slate-400">Maior alavanca hoje:</span>
                    <strong className="text-[#C2410C] dark:text-[#FDBA74] font-semibold tabular-nums">
                      {result.priorities[0].meta.label} ({result.priorities[0].score}%)
                    </strong>
                  </div>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 pt-1">
                    0–39 atenção · 40–69 desenvolvimento · 70–100 força
                  </p>
                </div>
              </div>

              {/* Right: Animated Hexagonal Radar Chart */}
              <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-ui text-sm font-bold text-slate-900 dark:text-white">
                      Radar dos 6 Pilares (Inspirado no Modelo PERMA + Vitalidade)
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Versão simplificada inspirada em Martin Seligman (2011) vs. faixa de florescimento (70%)
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-sm bg-[#0F766E]" /> Você
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-sm border border-dashed border-amber-500" />{" "}
                      Meta 70%
                    </span>
                  </div>
                </div>

                <div className="w-full h-[265px] sm:h-[285px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="74%">
                      <PolarGrid stroke="#94A3B8" strokeOpacity={0.28} />
                      <PolarAngleAxis
                        dataKey="subject"
                        tick={{ fill: "currentColor", fontSize: 11, fontWeight: 600 }}
                        className="text-slate-700 dark:text-slate-200"
                      />
                      <PolarRadiusAxis
                        angle={30}
                        domain={[0, 100]}
                        tick={{ fontSize: 10, fill: "#94A3B8" }}
                        tickCount={5}
                      />
                      <Radar
                        name="Zona de Florescimento (70%)"
                        dataKey="benchmark"
                        stroke="#F59E0B"
                        strokeDasharray="4 4"
                        fill="#F59E0B"
                        fillOpacity={0.05}
                        isAnimationActive={false}
                      />
                      <Radar
                        name={result.firstName}
                        dataKey="score"
                        stroke="#0F766E"
                        strokeWidth={2.5}
                        fill="#10B981"
                        fillOpacity={0.28}
                        isAnimationActive={!reducedMotion}
                        animationDuration={750}
                      />
                      <Tooltip
                        formatter={(value: number, name: string) => [`${value}%`, name]}
                        contentStyle={{
                          borderRadius: "12px",
                          border: "1px solid #334155",
                          backgroundColor: "#0F172A",
                          color: "#F8FAFC",
                          fontSize: "12px",
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </section>

            {/* 3. Scannable 6-Pillar Infographic Cards with Animated Bars + "Ver detalhes" */}
            <section aria-labelledby="pillars-breakdown-heading" className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                    Infográfico por Dimensão
                  </p>
                  <h3
                    id="pillars-breakdown-heading"
                    className="font-editorial text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white"
                  >
                    Seus 6 Pilares PERMA+V em Detalhe
                  </h3>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Toque em “Ver detalhes” para abrir a prática recomendada
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {result.dimensions.map((dim, idx) => {
                  const z = ZONE_LABELS[dim.zone];
                  const isOpen = expandedPillar === dim.key;
                  return (
                    <article
                      key={dim.key}
                      className="rounded-xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="h-8 w-8 rounded-lg text-white font-mono text-xs font-bold inline-flex items-center justify-center shrink-0"
                            style={{ backgroundColor: dim.meta.colorHex }}
                          >
                            {dim.key}
                          </span>
                          <div className="min-w-0">
                            <h4 className="font-ui text-sm font-bold text-slate-900 dark:text-white truncate">
                              {dim.meta.label}
                            </h4>
                            <span
                              className="font-mono text-[11px] font-semibold"
                              style={{ color: z.hex }}
                            >
                              {z.label}
                            </span>
                          </div>
                        </div>
                        <span className="font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-white shrink-0">
                          {dim.score}%
                        </span>
                      </div>

                      {/* Animated horizontal progress bar */}
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: dim.meta.colorHex }}
                          initial={{ width: reducedMotion ? `${dim.score}%` : "0%" }}
                          animate={{ width: `${Math.max(4, dim.score)}%` }}
                          transition={{
                            duration: reducedMotion ? 0 : 0.65,
                            delay: reducedMotion ? 0 : idx * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        />
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {dim.meta.zoneCopy[dim.zone]}
                      </p>

                      <button
                        type="button"
                        onClick={() => setExpandedPillar(isOpen ? null : dim.key)}
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                      >
                        <span>{isOpen ? "Ocultar detalhes" : "Ver detalhes e prática"}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                          <p className="text-slate-700 dark:text-slate-200">
                            <strong className="font-semibold">Microação 24–48h:</strong>{" "}
                            {dim.meta.actions24_48h[0]}
                          </p>
                          <div className="flex flex-wrap gap-2 pt-1">
                            <Link
                              to={dim.meta.correlatedModule.path}
                              onClick={onClose}
                              className="inline-flex items-center gap-1 font-semibold text-[#C2410C] dark:text-[#FDBA74] hover:underline"
                            >
                              {dim.meta.correlatedModule.title.split("·")[0].trim()}{" "}
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                            <span className="text-slate-400">·</span>
                            <Link
                              to={dim.meta.correlatedAxis.path}
                              onClick={onClose}
                              className="inline-flex items-center gap-1 font-semibold text-[#0891B2] dark:text-[#22D3EE] hover:underline"
                            >
                              Eixo 0{dim.meta.correlatedAxis.number}{" "}
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>

            {/* 4. Microplano 24–48h + Correlação Direta com Módulos e 7 Eixos */}
            <section
              aria-labelledby="roadmap-correlated-heading"
              className="grid grid-cols-1 lg:grid-cols-12 gap-5"
            >
              {/* Microplan 24-48h */}
              <div className="lg:col-span-5 rounded-2xl bg-[#FAF7F2] dark:bg-[#161C29] border border-[#E4DDD0] dark:border-slate-800 p-5 sm:p-6 space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C2410C] dark:text-[#FDBA74]">
                    Transferência Prática · 24–48h
                  </p>
                  <h3
                    id="roadmap-correlated-heading"
                    className="font-editorial text-xl font-semibold text-slate-900 dark:text-white mt-0.5"
                  >
                    Microplano de {result.firstName}
                  </h3>
                </div>

                <div className="space-y-3">
                  {result.microplan24_48h.map((step, idx) => (
                    <div
                      key={step.dimensionKey}
                      className="rounded-xl bg-white dark:bg-[#111622] border border-slate-200 dark:border-slate-800 p-4 space-y-1.5"
                    >
                      <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider">
                        <span
                          className="px-2 py-0.5 rounded text-white"
                          style={{ backgroundColor: step.colorHex }}
                        >
                          Passo 0{idx + 1} · {step.dimensionKey}
                        </span>
                        <span className="text-slate-600 dark:text-slate-300">
                          {step.dimensionLabel}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        {step.action}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Correlated Modules & 7 Axes */}
              <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#161C29] border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                    Trilha Recomendada na Plataforma
                  </p>
                  <h3 className="font-editorial text-xl font-semibold text-slate-900 dark:text-white mt-0.5">
                    Módulos e Eixos Correlacionados ao Seu Resultado
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Programa 1 Modules */}
                  {result.recommendedModules.map((mod) => (
                    <div
                      key={mod.id}
                      className="rounded-xl bg-[#FAF7F2] dark:bg-[#111622] border border-[#E4DDD0] dark:border-slate-800 p-4 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1">
                          <BookOpen className="w-3 h-3" aria-hidden="true" />
                          Ciência do Bem-Estar
                        </p>
                        <h4 className="font-ui text-sm font-bold text-slate-900 dark:text-white leading-snug">
                          {mod.title}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {mod.reason}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-800">
                        <Link
                          to={mod.path}
                          onClick={onClose}
                          className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1"
                        >
                          Abrir módulo <ArrowRight className="w-3 h-3" />
                        </Link>
                        <span className="text-slate-400">·</span>
                        <Link
                          to={mod.toolPath}
                          onClick={onClose}
                          className="text-xs font-semibold text-slate-700 dark:text-slate-200 hover:underline"
                        >
                          {mod.toolLabel}
                        </Link>
                      </div>
                    </div>
                  ))}

                  {/* Programa 2 Axes */}
                  {result.recommendedAxes.map((axis) => (
                    <div
                      key={axis.number}
                      className="rounded-xl bg-[#F4FAFC] dark:bg-[#111622] border border-cyan-200/70 dark:border-slate-800 p-4 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0891B2] dark:text-[#22D3EE] inline-flex items-center gap-1">
                          <Compass className="w-3 h-3" aria-hidden="true" />
                          Curso 7 Eixos
                        </p>
                        <h4 className="font-ui text-sm font-bold text-slate-900 dark:text-white leading-snug">
                          {axis.title}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {axis.reason}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-cyan-200/60 dark:border-slate-800">
                        <Link
                          to={axis.path}
                          onClick={onClose}
                          className="text-xs font-semibold text-[#0891B2] dark:text-[#22D3EE] hover:underline inline-flex items-center gap-1"
                        >
                          Explorar este Eixo <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 4B. Interactive Prescribed 7-Day Activation Protocol (PERMA+V) */}
            {(() => {
              const activeProtoKey: PermaDimensionKey =
                selectedProtocolPillar ?? result.sevenDayProtocol.primaryPillar;
              const activeProto = PERMA_SEVEN_DAY_PROTOCOLS[activeProtoKey];
              const doneInActive = activeProto.days.filter(
                (d) => completedDays[`${activeProtoKey}-${d.day}`],
              ).length;
              return (
                <section
                  aria-labelledby="seven-day-protocol-heading"
                  className="rounded-2xl bg-[#FAF7F2] dark:bg-[#161C29] border border-[#E4DDD0] dark:border-slate-800 p-5 sm:p-6 space-y-5"
                >
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="space-y-1.5 max-w-2xl">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5">
                        <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        Prescritor Comportamental PERMA+V · 7 Dias
                      </p>
                      <h3
                        id="seven-day-protocol-heading"
                        className="font-editorial text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white leading-snug"
                      >
                        {activeProto.protocolTitlePtBr}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {activeProtoKey === result.sevenDayProtocol.primaryPillar
                          ? result.sevenDayProtocol.summaryPtBr
                          : activeProto.subtitlePtBr}
                      </p>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Escolher dimensão do protocolo de 7 dias"
                      className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#111622] border border-slate-200 dark:border-slate-800 shrink-0"
                    >
                      {PERMA_ORDER.map((k) => {
                        const isSel = k === activeProtoKey;
                        const isPrimary = k === result.sevenDayProtocol.primaryPillar;
                        return (
                          <button
                            key={k}
                            type="button"
                            role="tab"
                            aria-selected={isSel}
                            onClick={() => setSelectedProtocolPillar(k)}
                            title={
                              isPrimary
                                ? `${PERMA_SEVEN_DAY_PROTOCOLS[k].pillarNamePtBr} (Prioridade recomendada)`
                                : PERMA_SEVEN_DAY_PROTOCOLS[k].pillarNamePtBr
                            }
                            className={`min-w-[38px] min-h-[38px] px-2.5 rounded-lg font-mono text-xs font-bold transition-colors whitespace-nowrap ${
                              isSel
                                ? "text-white shadow-sm"
                                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                            }`}
                            style={isSel ? { backgroundColor: PERMA_SEVEN_DAY_PROTOCOLS[k].colorHex } : undefined}
                          >
                            {k}
                            {isPrimary ? "*" : ""}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 border-y border-slate-200/80 dark:border-slate-800 py-2.5">
                    <span>
                      * Pilar prioritário prescrito pelo seu radar ({result.sevenDayProtocol.primaryProtocol.pillarNamePtBr})
                    </span>
                    <span className="font-mono font-semibold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                      {doneInActive}/7 dias marcados
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeProto.days.map((step) => {
                      const isChecked = Boolean(completedDays[`${activeProtoKey}-${step.day}`]);
                      return (
                        <button
                          key={step.day}
                          type="button"
                          onClick={() => toggleProtocolDay(activeProtoKey, step.day)}
                          aria-pressed={isChecked}
                          className={`text-left rounded-xl p-4 border transition-colors flex items-start gap-3 ${
                            isChecked
                              ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
                              : "bg-white dark:bg-[#111622] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                          }`}
                        >
                          <span
                            className={`mt-0.5 h-6 w-6 rounded-md border flex items-center justify-center shrink-0 font-mono text-[11px] font-bold transition-colors ${
                              isChecked
                                ? "bg-[#0F766E] border-[#0F766E] text-white"
                                : "border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                            }`}
                          >
                            {isChecked ? <Check className="w-3.5 h-3.5" /> : step.day}
                          </span>
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <span className="font-ui text-sm font-bold text-slate-900 dark:text-white">
                                Dia 0{step.day} · {step.title}
                              </span>
                              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                {step.durationLabel}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              {step.microActionPtBr}
                            </p>
                            <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                              {step.evidenceAnchor}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs text-slate-600 dark:text-slate-300">
                    <p className="leading-relaxed max-w-2xl">
                      <strong className="text-slate-900 dark:text-white font-semibold">
                        Nota de rigor PAA:
                      </strong>{" "}
                      {activeProto.paaGuardrailNotePtBr}
                    </p>
                    {result.sevenDayProtocol.matchedTedTalks[0] && (
                      <a
                        href={result.sevenDayProtocol.matchedTedTalks[0].directUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>
                          TED recomendado ({result.sevenDayProtocol.matchedTedTalks[0].speaker})
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </section>
              );
            })()}

            {/* 5. High-Conversion Action Panel + Non-Clinical Safety Note */}
            <section className="rounded-2xl bg-[#0F172A] text-white p-6 sm:p-7 space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="space-y-1.5 max-w-2xl">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FDE047]">
                    Próximo Passo Recomendado · {INSTITUTE_BRAND.name}
                  </p>
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
                    Leve seu Mapa PERMA+V em PDF e transforme insight em rotina real, {result.firstName}.
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Baixe o relatório oficial completo com gráficos e recomendações ou converse agora
                    com nossa equipe e com a tutora AlegrIA para levar essa metodologia à sua rotina,
                    escola ou organização.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={downloadingPdf}
                    className="min-h-[46px] px-5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap disabled:opacity-70"
                  >
                    {downloadingPdf ? (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <FileDown className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>Baixar Relatório Oficial em PDF</span>
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleAskAlegria}
                      className="min-h-[42px] px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#5EEAD4]" aria-hidden="true" />
                      <span>Aprofundar com AlegrIA</span>
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] px-4 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Quero conversar com a equipe</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-slate-300">
                <div className="space-y-1.5 max-w-3xl">
                  <p className="flex items-start gap-2 leading-relaxed">
                    <ShieldCheck className="w-4 h-4 text-[#5EEAD4] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{NON_CLINICAL_ESCALATION_NOTE}</span>
                  </p>
                  <p className="text-[11px] text-slate-400 pl-6 leading-relaxed">
                    Crédito metodológico: {PERMA_METHODOLOGICAL_CREDIT.fullCredit}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    to="/#planos"
                    onClick={onClose}
                    className="font-semibold text-[#FDE047] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <Target className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ver Planos</span>
                  </Link>
                  <button
                    type="button"
                    onClick={onRetake}
                    className="font-semibold text-slate-300 hover:text-white inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Refazer</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Quiet Institutional Signature */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                <span>
                  {INSTITUTE_BRAND.name} · {INSTITUTE_BRAND.websiteDisplay} ·{" "}
                  {INSTITUTE_BRAND.instagramHandle}
                </span>
              </div>
              <span className="font-mono text-[11px]">
                Registrado em {new Date(result.completedAtIso).toLocaleDateString("pt-BR")}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
