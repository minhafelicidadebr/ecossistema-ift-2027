import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  LockOpen,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  BRASILIA_RAS,
  getRaById,
  type BrasiliaSectorId,
  type CitizenAgeTrack,
} from "@/lib/brasilia/brasiliaData";
import {
  RESEARCH_CONSENT_VERSION,
  RESEARCH_INSTRUMENTS,
  getRecommendedInstrumentForContext,
  type ResearchCourseTrackId,
  type ResearchInstrumentId,
  type ResearchUnlockSummary,
} from "@/lib/research/researchUnlockCore";
import { submitResearchAndUnlock } from "@/lib/research/researchUnlockService";

interface ResearchUnlockModalProps {
  open: boolean;
  onClose: () => void;
  trackId: ResearchCourseTrackId;
  targetLabel?: string;
  targetRoute?: string;
  defaultSectorId?: BrasiliaSectorId;
  defaultAgeTrack?: CitizenAgeTrack;
  defaultRaId?: string;
  onUnlocked?: (summary: ResearchUnlockSummary) => void;
}

const DEFAULT_SCORES: Record<"p" | "e" | "r" | "m" | "a" | "v", number> = {
  p: 7,
  e: 7,
  r: 7,
  m: 7,
  a: 7,
  v: 6,
};

export default function ResearchUnlockModal({
  open,
  onClose,
  trackId,
  targetLabel,
  targetRoute,
  defaultSectorId = "cidadao",
  defaultAgeTrack = "adulto",
  defaultRaId = "plano-piloto",
  onUnlocked,
}: ResearchUnlockModalProps) {
  const recommendedInstrument = getRecommendedInstrumentForContext(defaultSectorId, trackId);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [instrumentId, setInstrumentId] = useState<ResearchInstrumentId>(recommendedInstrument);
  const [raId, setRaId] = useState<string>(defaultRaId);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [minorGuardianAcknowledged, setMinorGuardianAcknowledged] = useState(
    defaultAgeTrack !== "jovem",
  );
  const [scores, setScores] = useState<Record<"p" | "e" | "r" | "m" | "a" | "v", number>>(
    DEFAULT_SCORES,
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [summary, setSummary] = useState<ResearchUnlockSummary | null>(null);

  useEffect(() => {
    if (open) {
      setStep(1);
      setInstrumentId(getRecommendedInstrumentForContext(defaultSectorId, trackId));
      setRaId(defaultRaId);
      setConsentAccepted(false);
      setMinorGuardianAcknowledged(defaultAgeTrack !== "jovem");
      setErrorMsg(null);
      setSummary(null);
    }
  }, [open, defaultSectorId, defaultAgeTrack, defaultRaId, trackId]);

  if (!open) return null;

  const instrument = RESEARCH_INSTRUMENTS[instrumentId];
  const activeRa = getRaById(raId);
  const isYouthTrack = trackId === "jovens_5_modulos" || defaultAgeTrack === "jovem";

  const handleProceedToSurvey = () => {
    if (!consentAccepted) {
      setErrorMsg(
        "Marque a caixa de aceite do Termo de Consentimento Científico (TCLE) para continuar.",
      );
      return;
    }
    if (isYouthTrack && !minorGuardianAcknowledged) {
      setErrorMsg(
        "Confirme a leitura do aviso de privacidade para jovens (LGPD Art. 14) para continuar.",
      );
      return;
    }
    setErrorMsg(null);
    setStep(2);
  };

  const handleSubmitSurvey = async () => {
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await submitResearchAndUnlock({
        trackId,
        instrumentId,
        raId,
        sectorId: defaultSectorId,
        ageTrack: isYouthTrack ? "jovem" : "adulto",
        consentAccepted,
        minorGuardianAcknowledged: isYouthTrack ? minorGuardianAcknowledged : true,
        scores,
      });

      if (!res.ok || !res.summary) {
        setErrorMsg(res.error || "Não foi possível concluir o desbloqueio agora.");
        return;
      }

      setSummary(res.summary);
      setStep(3);
      onUnlocked?.(res.summary);
    } finally {
      setSubmitting(false);
    }
  };

  const courseDisplayName =
    trackId === "jovens_5_modulos"
      ? "Ciência do Bem-Estar para Jovens (Módulos 2 a 5)"
      : "Formação em Ciência da Felicidade (Eixos 2 a 7)";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="research-unlock-title"
      data-testid="research-unlock-modal"
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0D1526] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-white/15 border-b-[4px] border-b-[#0369A1] shadow-2xl">
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 sm:px-8 py-5 bg-white/95 dark:bg-[#0D1526]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10">
          <div>
            <p className="text-xs font-semibold text-[#0369A1] dark:text-amber-300">
              Acesso Gratuito via Pesquisa Científica Social · Passo {step} de 3
            </p>
            <h2
              id="research-unlock-title"
              className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]"
            >
              {step === 1
                ? "Desbloqueie gratuitamente participando da pesquisa"
                : step === 2
                  ? instrument.title
                  : "Parabéns! Seu acesso completo foi desbloqueado"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de desbloqueio"
            data-testid="research-unlock-close"
            className="min-h-[38px] min-w-[38px] rounded-xl border border-slate-200 dark:border-white/15 inline-flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* STEP 1: TCLE + LGPD CONSENT */}
          {step === 1 && (
            <div className="space-y-5" data-testid="research-unlock-step-1">
              <div className="rounded-2xl border border-sky-200/80 dark:border-sky-500/30 bg-sky-50/70 dark:bg-sky-950/30 p-4 sm:p-5 space-y-2">
                <p className="text-sm font-semibold text-slate-950 dark:text-white flex items-center gap-2">
                  <LockOpen className="w-4 h-4 text-[#0369A1] dark:text-amber-300 shrink-0" aria-hidden="true" />
                  <span>Por que a pesquisa libera {courseDisplayName} sem custo?</span>
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  O Módulo 1 é sempre aberto para você conhecer o método. Para desbloquear{" "}
                  <strong>100% dos demais módulos gratuitamente</strong> e já alimentar o seu painel
                  pessoal com seu retrato de bem-estar, basta responder a 6 perguntas rápidas (
                  {instrument.estimatedMinutes}) que ajudam o Instituto Felicidade para Todos a mapear
                  e fortalecer projetos de bem-estar em Brasília-DF.
                </p>
              </div>

              {/* Instrument & RA Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="research-instrument-select"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Pesquisa científica vinculada
                  </label>
                  <select
                    id="research-instrument-select"
                    value={instrumentId}
                    onChange={(e) => setInstrumentId(e.target.value as ResearchInstrumentId)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#08101E] text-sm font-medium text-slate-900 dark:text-white"
                  >
                    <option value="bem_estar_pessoal">
                      Pesquisa de Bem-Estar Pessoal (2–3 min)
                    </option>
                    <option value="fib_t">
                      Pesquisa FIB-T · Bem-Estar no Trabalho / Escola
                    </option>
                    <option value="fib_cidades">
                      Pesquisa Territorial FIB-Cidades · Brasília-DF
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="research-ra-select"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Sua Região Administrativa (apenas estatística)
                  </label>
                  <select
                    id="research-ra-select"
                    value={raId}
                    onChange={(e) => setRaId(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#08101E] text-sm font-medium text-slate-900 dark:text-white"
                  >
                    {BRASILIA_RAS.map((ra) => (
                      <option key={ra.id} value={ra.id}>
                        {ra.romanCode} — {ra.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Scientific Research TCLE Box */}
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#08101E] p-4 sm:p-5 space-y-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-950 dark:text-white inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    Termo de Consentimento Livre e Esclarecido (TCLE · Pesquisa Social)
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {RESEARCH_CONSENT_VERSION}
                  </span>
                </div>
                <p>
                  <strong>1. Finalidade científica e social:</strong> As respostas geram seu retrato
                  educacional de bem-estar e compõem estatísticas territoriais anônimas de Brasília-DF
                  (Instituto Felicidade para Todos).
                </p>
                <p>
                  <strong>2. Privacidade e Anonimato (LGPD Lei 13.709/2018):</strong> O banco de
                  pesquisa científica armazena <strong>zero dados pessoais identificáveis</strong> (sem
                  nome, e-mail, CPF ou telefone). Resultados públicos são divulgados apenas de forma
                  agregada (k-anonimato).
                </p>
                <p>
                  <strong>3. Escopo educacional (não clínico):</strong> Esta pesquisa tem caráter
                  educativo e preventivo; não substitui avaliação médica ou psicológica (em caso de
                  urgência emocional, ligue 188 — CVV).
                </p>
              </div>

              {/* Consent Checkboxes */}
              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                  <input
                    type="checkbox"
                    data-testid="tcle-consent-checkbox"
                    checked={consentAccepted}
                    onChange={(e) => {
                      setConsentAccepted(e.target.checked);
                      if (e.target.checked) setErrorMsg(null);
                    }}
                    className="mt-1 h-4 w-4 rounded border-slate-400 accent-[#0369A1]"
                  />
                  <span>
                    Li e concordo com o <strong>Termo de Consentimento Científico (TCLE)</strong> para
                    uso anônimo e agregado das minhas respostas na pesquisa social de bem-estar.
                  </span>
                </label>

                {isYouthTrack && (
                  <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                    <input
                      type="checkbox"
                      data-testid="tcle-minor-checkbox"
                      checked={minorGuardianAcknowledged}
                      onChange={(e) => {
                        setMinorGuardianAcknowledged(e.target.checked);
                        if (e.target.checked) setErrorMsg(null);
                      }}
                      className="mt-1 h-4 w-4 rounded border-slate-400 accent-[#0369A1]"
                    />
                    <span>
                      <strong>Proteção ao Adolescente (LGPD Art. 14):</strong> Confirmo que esta
                      pesquisa não coleta dados pessoais identificáveis e que, se menor de 18 anos,
                      posso compartilhar esta trilha com meu responsável ou educador.
                    </span>
                  </label>
                )}
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-white/15 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
                >
                  Continuar no Módulo 1 por enquanto
                </button>
                <button
                  type="button"
                  data-testid="tcle-continue-btn"
                  onClick={handleProceedToSurvey}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Responder 6 perguntas e desbloquear</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: 6-QUESTION SCIENTIFIC BASELINE SURVEY */}
          {step === 2 && (
            <div className="space-y-5" data-testid="research-unlock-step-2">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {instrument.audienceSummary} · Região selecionada:{" "}
                <strong>
                  {activeRa.name} ({activeRa.romanCode})
                </strong>
                . Arraste cada marcador de 0 a 10 conforme sua realidade nos últimos 7 dias.
              </p>

              <div className="space-y-4">
                {instrument.questions.map((q, idx) => {
                  const val = scores[q.dimensionKey];
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-[#08101E] p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-[#0369A1] dark:text-amber-300">
                            0{idx + 1}. {q.label}
                          </p>
                          <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white leading-snug">
                            {q.prompt}
                          </p>
                        </div>
                        <span className="font-mono tabular-nums text-base font-bold text-[#0369A1] dark:text-amber-300 shrink-0">
                          {val}/10
                        </span>
                      </div>

                      <input
                        type="range"
                        min={0}
                        max={10}
                        step={1}
                        aria-label={`${q.label}: nota de 0 a 10`}
                        value={val}
                        onChange={(e) =>
                          setScores((prev) => ({
                            ...prev,
                            [q.dimensionKey]: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-[#0369A1] cursor-pointer"
                      />
                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                        <span>0 · {q.lowAnchor}</span>
                        <span>10 · {q.highAnchor}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-white/15 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
                >
                  Voltar ao TCLE
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  data-testid="research-submit-unlock-btn"
                  onClick={handleSubmitSurvey}
                  className="min-h-[46px] px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {submitting
                      ? "Registrando pesquisa..."
                      : "Concluir pesquisa e liberar acesso gratuito"}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: CONGRATULATIONS + CIVIC IMPACT + DASHBOARD SYNCED */}
          {step === 3 && summary && (
            <div className="space-y-5" data-testid="research-unlock-step-3">
              <div className="rounded-2xl border border-emerald-200 dark:border-emerald-500/35 bg-emerald-50/80 dark:bg-emerald-950/30 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Acesso gratuito completo liberado + Painel pessoal atualizado!</span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  Sua linha de base já alimentou seu painel pessoal de evolução e sua resposta anônima
                  agora contribui para o mapa científico de bem-estar de{" "}
                  <strong>
                    {activeRa.name} ({activeRa.romanCode})
                  </strong>
                  .
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="rounded-2xl border border-slate-200 dark:border-white/10 border-b-[3px] border-b-[#0369A1] bg-white dark:bg-[#08101E] p-4 shadow-sm">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Índice inicial de bem-estar
                  </p>
                  <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#0369A1] dark:text-amber-300">
                    {summary.overallScore}/100
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 dark:border-white/10 border-b-[3px] border-b-emerald-500 bg-white dark:bg-[#08101E] p-4 shadow-sm">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Seu ponto forte hoje
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-950 dark:text-white leading-snug">
                    {summary.strongestDimensionLabel}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 dark:border-white/10 border-b-[3px] border-b-amber-500 bg-white dark:bg-[#08101E] p-4 shadow-sm">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Maior oportunidade de cuidado
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-950 dark:text-white leading-snug">
                    {summary.focusDimensionLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <Award className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                <span>
                  TCLE registrado ({summary.consentVersion}) · Privacidade garantida sem dados pessoais
                  na base científica.
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <Link
                  to="/ciencia-da-felicidade/painel"
                  onClick={onClose}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-white/15 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 inline-flex items-center gap-1.5"
                >
                  <span>Ver meu painel atualizado</span>
                </Link>
                {targetRoute ? (
                  <Link
                    to={targetRoute}
                    onClick={onClose}
                    data-testid="research-unlock-enter-target"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <span>{targetLabel || "Abrir módulo desbloqueado"}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    data-testid="research-unlock-done-btn"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Explorar todos os módulos liberados</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
