import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Check,
  Copy,
  Download,
  Heart,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";
import {
  formatGradePtBr,
  type ProvinhaTrack,
} from "@/lib/provinha-da-alegria/provinhaEngine";
import {
  downloadProvinhaDiplomaPdf,
  downloadProvinhaDiplomaPng,
} from "@/lib/provinha-da-alegria/provinhaDiplomaPdf";
import {
  DEFAULT_DIPLOMA_NAME,
  setProvinhaStudentName,
} from "@/lib/provinha-da-alegria/provinhaStorage";
import {
  MARKETING_PARTNERS,
  getPartnerById,
} from "@/lib/provinha-da-alegria/provinhaAlegria2Engine";
import { PrestigeDiplomaCanvasPreview } from "./PrestigeDiplomaCanvasPreview";

export interface ProvinhaDiplomaCardProps {
  studentName: string;
  onStudentNameChange?: (nextName: string) => void;
  track: ProvinhaTrack;
  trackLabel: string;
  moduleTitle: string;
  axisNumber?: number;
  gradeTen: number;
  scorePercent: number;
  xpEarned: number;
  certificateCode: string;
  issuedAtIso: string;
  distinction: boolean;
  compact?: boolean;
  initialPartnerId?: string;
  onPartnerChange?: (partnerId: string) => void;
  onNavigateExternal?: () => void;
}

export function ProvinhaDiplomaCard({
  studentName,
  onStudentNameChange,
  track,
  trackLabel,
  moduleTitle,
  axisNumber,
  gradeTen,
  scorePercent,
  xpEarned,
  certificateCode,
  issuedAtIso,
  distinction,
  compact = false,
  initialPartnerId = "instituto",
  onPartnerChange,
  onNavigateExternal,
}: ProvinhaDiplomaCardProps) {
  const [liveName, setLiveName] = useState<string>(
    studentName === DEFAULT_DIPLOMA_NAME ? "" : studentName,
  );
  const [partnerId, setPartnerId] = useState<string>(initialPartnerId);
  const [copied, setCopied] = useState(false);
  const [downloadedKind, setDownloadedKind] = useState<"pdf" | "png" | null>(null);

  const activePartner = getPartnerById(partnerId);
  const effectiveName = liveName.trim() || DEFAULT_DIPLOMA_NAME;

  const handleLiveNameInput = (raw: string) => {
    const next = raw.slice(0, 64);
    setLiveName(next);
    const cleaned = next.replace(/\s+/g, " ").trim();
    setProvinhaStudentName(cleaned);
    onStudentNameChange?.(cleaned);
  };

  const handlePartnerSelect = (id: string) => {
    setPartnerId(id);
    onPartnerChange?.(id);
  };

  const buildPayload = () => ({
    studentName: effectiveName,
    track,
    trackLabel,
    moduleTitle,
    axisNumber,
    gradeTen,
    scorePercent,
    xpEarned,
    certificateCode,
    issuedAtIso,
    distinction,
    partnerName: activePartner.name,
    partnerCategory: activePartner.category,
    partnerMonogram: activePartner.sealMonogram,
  });

  const handleDownloadPdf = () => {
    downloadProvinhaDiplomaPdf(buildPayload());
    setDownloadedKind("pdf");
    window.setTimeout(() => setDownloadedKind(null), 2600);
  };

  const handleDownloadPng = () => {
    downloadProvinhaDiplomaPng(buildPayload());
    setDownloadedKind("png");
    window.setTimeout(() => setDownloadedKind(null), 2600);
  };

  const handleCopySummary = async () => {
    const line = `Concluí a Provinha da Alegria (${moduleTitle}) no Instituto Felicidade para Todos com nota ${formatGradePtBr(gradeTen)}/10 (${scorePercent}%). Código do Diplominha: ${certificateCode}`;
    try {
      await navigator.clipboard.writeText(line);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore clipboard failure in restricted iframes
    }
  };

  return (
    <article
      aria-label={`Diplominha de Participação — ${moduleTitle}`}
      className="space-y-4"
    >
      {/* Barra Atelier Ao Vivo: Digitação Instantânea + Seletor Marketing 3.0 */}
      <div className="rounded-2xl border border-[#E7DEC9] dark:border-slate-700/80 bg-[#FFFDF8] dark:bg-[#111B2B] p-4 sm:p-5 space-y-3.5 shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end">
          <div className="md:col-span-7 space-y-1.5">
            <label
              htmlFor={`diploma-live-name-${certificateCode}`}
              className="flex items-center gap-1.5 text-xs font-bold text-[#162033] dark:text-slate-100"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
              <span>Escreva seu nome e veja o Diplominha atualizar ao vivo</span>
            </label>
            <input
              id={`diploma-live-name-${certificateCode}`}
              type="text"
              value={liveName}
              onChange={(e) => handleLiveNameInput(e.target.value)}
              maxLength={64}
              placeholder="Ex.: Marina Oliveira (aparece na hora no certificado)"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-[#162033] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706]"
            />
          </div>

          <div className="md:col-span-5 space-y-1.5">
            <label
              htmlFor={`diploma-partner-${certificateCode}`}
              className="flex items-center gap-1.5 text-xs font-bold text-[#162033] dark:text-slate-100"
            >
              <Building2 className="h-3.5 w-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
              <span>Oferecimento · Escola / Parceiro da Educação</span>
            </label>
            <select
              id={`diploma-partner-${certificateCode}`}
              value={partnerId}
              onChange={(e) => handlePartnerSelect(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B6E75] cursor-pointer"
            >
              {MARKETING_PARTNERS.map((partner) => (
                <option key={partner.id} value={partner.id}>
                  {partner.name} ({partner.shortBadge})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Preview Ao Vivo de Alta Joalheria Editorial (Pergaminho Guilloché + Prisma Solar) */}
      <PrestigeDiplomaCanvasPreview
        studentName={liveName}
        track={track}
        trackLabel={trackLabel}
        moduleTitle={moduleTitle}
        axisNumber={axisNumber}
        gradeTen={gradeTen}
        scorePercent={scorePercent}
        xpEarned={xpEarned}
        certificateCode={certificateCode}
        issuedAtIso={issuedAtIso}
        distinction={distinction}
        partnerName={activePartner.name}
        partnerCategory={activePartner.category}
        partnerMonogram={activePartner.sealMonogram}
        compact={compact}
      />

      {/* Ações de Download 300 DPI (PDF + PNG) e Compartilhamento */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-xs text-[#5B6475] dark:text-slate-400">
          Exportação em alta definição (300 DPI) idêntica ao modelo acima · Nome salvo localmente
          (LGPD Art. 14).
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-stone-50 dark:hover:bg-slate-800 text-xs font-semibold text-foreground transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Resumo copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copiar resumo</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 rounded-xl border border-[#D4B15C]/70 bg-[#FFF9EB] dark:bg-amber-950/30 hover:bg-[#FCEFD2] dark:hover:bg-amber-900/40 text-xs font-bold text-[#7A5410] dark:text-amber-300 transition-colors cursor-pointer"
          >
            {downloadedKind === "png" ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PNG salvo!</span>
              </>
            ) : (
              <>
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Baixar Imagem PNG</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 rounded-xl bg-[#0B6E75] hover:bg-[#095A60] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
          >
            {downloadedKind === "pdf" ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>PDF 300 DPI salvo!</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Baixar Diplominha PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Atalho Direto para Celebrar no Mural de Gentilezas (Kudos) */}
      <div className="rounded-2xl border border-[#D71765]/25 bg-gradient-to-r from-[#FDF0F5] via-[#FFFDF8] to-[#EFFCFC] dark:from-pink-950/25 dark:via-[#111B2B] dark:to-teal-950/25 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <span className="shrink-0 w-8 h-8 rounded-lg bg-[#D71765]/12 text-[#D71765] dark:text-pink-300 flex items-center justify-center">
            <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
          </span>
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-[#162033] dark:text-white">
              Compartilhe gratidão no Mural de Gentilezas (Kudos)
            </p>
            <p className="text-[11px] text-[#475569] dark:text-slate-300">
              Envie um reconhecimento afetivo para colegas, professores ou familiares que inspiram sua jornada.
            </p>
          </div>
        </div>
        <Link
          to="/mural-gentilezas"
          onClick={onNavigateExternal}
          data-testid="diploma-card-kudos-cta"
          className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-[#D71765] hover:bg-[#B81356] text-white text-xs font-extrabold shadow-xs transition-colors whitespace-nowrap shrink-0"
        >
          <Heart className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Ir ao Mural de Gentilezas</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
