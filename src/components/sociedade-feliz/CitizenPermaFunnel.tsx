import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  analyzePermaVExpress,
  buildCitizenTrackRecommendation,
  buildMunicipalObservatorySnapshot,
  clearCitizenJourneyPreview,
  DAILY_MINUTES_OPTIONS,
  INTENTION_OPTIONS,
  loadCitizenJourneyPreview,
  PERMA_V_DIMENSIONS,
  PROFILE_OPTIONS,
  saveCitizenJourneyPreview,
  validateCitizenRegistration,
  type CitizenIntention,
  type CitizenProfile,
  type CitizenRegistration,
  type DailyMinutesOption,
  type PermaVExpressScores,
  type PermaVKey,
} from "@/lib/sociedade-feliz/citizenJourneyEngine";

const BRAZIL_STATES = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA",
  "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN",
  "RS", "RO", "RR", "SC", "SP", "SE", "TO",
] as const;

const DEFAULT_PERMA: PermaVExpressScores = {
  P: 6,
  E: 6,
  R: 7,
  M: 7,
  A: 6,
  V: 5,
};

const EMPTY_REGISTRATION: CitizenRegistration = {
  name: "",
  email: "",
  whatsapp: "",
  city: "",
  state: "SP",
  isUnder18: false,
  lgpdAccepted: false,
};

interface CitizenPermaFunnelProps {
  onOpenMunicipalPlaybook: (city?: string) => void;
}

export default function CitizenPermaFunnel({
  onOpenMunicipalPlaybook,
}: CitizenPermaFunnelProps) {
  const navigate = useNavigate();
  const initialStored = useMemo(() => loadCitizenJourneyPreview(), []);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(initialStored ? 4 : 1);
  const [profile, setProfile] = useState<CitizenProfile>(
    initialStored?.input.profile ?? "cidadao",
  );
  const [intention, setIntention] = useState<CitizenIntention>(
    initialStored?.input.intention ?? "saude_emocional",
  );
  const [dailyMinutes, setDailyMinutes] = useState<DailyMinutesOption>(
    initialStored?.input.dailyMinutes ?? 10,
  );
  const [permaScores, setPermaScores] = useState<PermaVExpressScores>(
    initialStored?.input.permaScores ?? DEFAULT_PERMA,
  );
  const [registration, setRegistration] = useState<CitizenRegistration>(
    initialStored?.input.registration ?? EMPTY_REGISTRATION,
  );
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const livePerma = useMemo(() => analyzePermaVExpress(permaScores), [permaScores]);

  const recommendation = useMemo(
    () =>
      buildCitizenTrackRecommendation({
        profile,
        intention,
        dailyMinutes,
        permaScores,
        registration,
      }),
    [profile, intention, dailyMinutes, permaScores, registration],
  );

  const observatory = useMemo(
    () =>
      buildMunicipalObservatorySnapshot(
        registration.city,
        registration.state,
        step === 4 ? permaScores : undefined,
      ),
    [registration.city, registration.state, step, permaScores],
  );

  const handlePermaChange = (key: PermaVKey, value: number) => {
    setPermaScores((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmitRegistration = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateCitizenRegistration(registration);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }
    setFormErrors({});
    saveCitizenJourneyPreview({
      profile,
      intention,
      dailyMinutes,
      permaScores,
      registration,
    });
    setStep(4);
  };

  const handleQuickDemoFill = () => {
    const sampleReg: CitizenRegistration = {
      name: "Camila Ferreira",
      email: "camila.demo@cidadania.org.br",
      whatsapp: "(11) 99812-4500",
      city: "Curitiba",
      state: "PR",
      isUnder18: false,
      lgpdAccepted: true,
    };
    const sampleScores: PermaVExpressScores = {
      P: 7,
      E: 6,
      R: 8,
      M: 7,
      A: 6,
      V: 4,
    };
    setProfile("cidadao");
    setIntention("saude_emocional");
    setDailyMinutes(10);
    setPermaScores(sampleScores);
    setRegistration(sampleReg);
    setFormErrors({});
    saveCitizenJourneyPreview({
      profile: "cidadao",
      intention: "saude_emocional",
      dailyMinutes: 10,
      permaScores: sampleScores,
      registration: sampleReg,
    });
    setStep(4);
  };

  const handleReset = () => {
    clearCitizenJourneyPreview();
    setStep(1);
    setFormErrors({});
  };

  const STEP_LABELS = [
    { id: 1, title: "01. Perfil e tempo" },
    { id: 2, title: "02. PERMA+V Express" },
    { id: 3, title: "03. Cadastro gratuito" },
    { id: 4, title: "04. Sua trilha e cidade" },
  ] as const;

  return (
    <div
      id="trilha-cidada"
      data-testid="citizen-perma-funnel"
      className="rounded-2xl bg-white dark:bg-[#111A2E] border border-[#E2DACB] dark:border-slate-800 overflow-hidden"
    >
      {/* Top Progress & Demo Shortcut Bar */}
      <div className="px-6 py-4 border-b border-[#E7E0D3] dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-[#FAF8F3] dark:bg-[#0D1424]">
        <ol className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
          {STEP_LABELS.map((item) => {
            const isCurrent = step === item.id;
            const isDone = step > item.id;
            return (
              <li
                key={item.id}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap ${
                  isCurrent
                    ? "text-[#0F766E] dark:text-[#2DD4BF] font-bold"
                    : isDone
                      ? "text-[#0F172A] dark:text-slate-200"
                      : "text-slate-400 dark:text-slate-500"
                }`}
              >
                {isDone && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                )}
                <span>{item.title}</span>
              </li>
            );
          })}
        </ol>

        <div className="flex items-center gap-3">
          {step < 4 ? (
            <button
              type="button"
              data-testid="funnel-quick-demo-btn"
              onClick={handleQuickDemoFill}
              className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline cursor-pointer whitespace-nowrap"
            >
              Simular jornada completa agora
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Refazer diagnóstico
            </button>
          )}
        </div>
      </div>

      {/* STEP 1: PERFIL, INTENÇÃO E TEMPO */}
      {step === 1 && (
        <div className="p-6 sm:p-8 space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <h3 className="font-editorial text-2xl font-bold text-[#0F172A] dark:text-white">
              Em 60 segundos, montamos sua trilha gratuita sob medida
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Conte quem você é, qual é seu objetivo hoje e quantos minutos cabem na sua rotina.
            </p>
          </div>

          {/* 1. Perfil */}
          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-[#0F172A] dark:text-white">
              1. Qual perfil melhor representa você hoje?
            </legend>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {PROFILE_OPTIONS.map((opt) => {
                const active = profile === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setProfile(opt.id)}
                    className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0F766E] text-white border-[#0F766E]"
                        : "bg-[#FAF8F3] dark:bg-[#0D1424] border-[#E2DACB] dark:border-slate-700 text-[#0F172A] dark:text-slate-100 hover:border-[#0F766E]"
                    }`}
                  >
                    <p className="text-sm font-semibold leading-snug">{opt.label}</p>
                    <p
                      className={`text-xs mt-1 leading-snug ${
                        active ? "text-emerald-50/90" : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {opt.hint}
                    </p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Intenção */}
          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-[#0F172A] dark:text-white">
              2. Qual é a sua principal intenção neste momento?
            </legend>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {INTENTION_OPTIONS.map((opt) => {
                const active = intention === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setIntention(opt.id)}
                    className={`min-h-[46px] px-4 py-3 rounded-xl border text-left text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#08151E] text-white border-[#08151E] dark:bg-[#2DD4BF] dark:text-[#08151E] dark:border-[#2DD4BF]"
                        : "bg-white dark:bg-[#0D1424] border-[#E2DACB] dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#0F766E]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 3. Minutos diários */}
          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-[#0F172A] dark:text-white">
              3. Quantos minutos por dia você pode dedicar?
            </legend>
            <div className="grid sm:grid-cols-3 gap-2.5">
              {DAILY_MINUTES_OPTIONS.map((opt) => {
                const active = dailyMinutes === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDailyMinutes(opt.value)}
                    className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? "bg-[#D96B16] text-white border-[#D96B16]"
                        : "bg-[#FAF8F3] dark:bg-[#0D1424] border-[#E2DACB] dark:border-slate-700 text-[#0F172A] dark:text-slate-100 hover:border-[#D96B16]"
                    }`}
                  >
                    <p className="font-mono text-sm font-bold tabular-nums">{opt.label}</p>
                    <p
                      className={`text-xs mt-1 ${
                        active ? "text-amber-50/95" : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {opt.rhythm}
                    </p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              data-testid="funnel-next-step2"
              onClick={() => setStep(2)}
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Avançar para o PERMA+V Express</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: DIAGNÓSTICO PERMA+V EXPRESS (6 DIMENSÕES) */}
      {step === 2 && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-1.5">
              <h3 className="font-editorial text-2xl font-bold text-[#0F172A] dark:text-white">
                Check-in PERMA+V Express (60 segundos)
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Avalie de 0 a 10 como esteve sua última semana. Esse resultado calibra sua trilha gratuita e contribui de forma anonimizada para o mapa de bem-estar da sua cidade.
              </p>
            </div>

            <div className="text-right shrink-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Índice atual de florescimento
              </p>
              <p className="font-mono text-3xl font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                {livePerma.overallPercent}%
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {PERMA_V_DIMENSIONS.map((dim) => {
              const value = permaScores[dim.key];
              return (
                <div
                  key={dim.key}
                  className="p-4 rounded-xl bg-[#FAF8F3] dark:bg-[#0D1424] border border-[#E7E0D3] dark:border-slate-800 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={`perma-slider-${dim.key}`}
                      className="text-sm font-semibold text-[#0F172A] dark:text-white"
                    >
                      {dim.key} · {dim.name}
                    </label>
                    <span className="font-mono text-sm font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                      {value}/10
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {dim.prompt}
                  </p>
                  <input
                    id={`perma-slider-${dim.key}`}
                    type="range"
                    min={0}
                    max={10}
                    step={1}
                    value={value}
                    onChange={(e) => handlePermaChange(dim.key, Number(e.target.value))}
                    className="w-full accent-[#0F766E] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono tabular-nums">
                    <span>0 · Baixo</span>
                    <span>5 · Regular</span>
                    <span>10 · Pleno</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Voltar</span>
            </button>
            <button
              type="button"
              data-testid="funnel-next-step3"
              onClick={() => setStep(3)}
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Ver minha trilha gratuita</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: CADASTRO CIDADÃO TRANSPARENTE (LGPD + SORTEIOS) */}
      {step === 3 && (
        <form onSubmit={handleSubmitRegistration} className="p-6 sm:p-8 space-y-6" noValidate>
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
              Diagnóstico pronto · Índice {livePerma.overallPercent}% · Alavanca principal:{" "}
              {livePerma.priorityLever.name}
            </p>
            <h3 className="font-editorial text-2xl font-bold text-[#0F172A] dark:text-white">
              Desbloqueie o curso gratuito e participe das premiações
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Seu e-mail e WhatsApp são usados apenas para liberar sua trilha gratuita, emitir seus Diplominhas da Provinha da Alegria e avisar quando você ganhar nos sorteios dos parceiros.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="cid-name" className="text-xs font-semibold text-[#0F172A] dark:text-slate-200">
                Nome completo
              </label>
              <input
                id="cid-name"
                type="text"
                value={registration.name}
                onChange={(e) => setRegistration({ ...registration, name: e.target.value })}
                placeholder="Ex.: Mariana Souza"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0D1424] border border-[#D8D0C0] dark:border-slate-700 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
              {formErrors.name && (
                <p className="text-xs text-rose-600 dark:text-rose-400">{formErrors.name}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cid-email" className="text-xs font-semibold text-[#0F172A] dark:text-slate-200">
                E-mail principal
              </label>
              <input
                id="cid-email"
                type="email"
                value={registration.email}
                onChange={(e) => setRegistration({ ...registration, email: e.target.value })}
                placeholder="voce@email.com"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0D1424] border border-[#D8D0C0] dark:border-slate-700 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
              {formErrors.email && (
                <p className="text-xs text-rose-600 dark:text-rose-400">{formErrors.email}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cid-phone" className="text-xs font-semibold text-[#0F172A] dark:text-slate-200">
                WhatsApp (com DDD)
              </label>
              <input
                id="cid-phone"
                type="tel"
                value={registration.whatsapp}
                onChange={(e) => setRegistration({ ...registration, whatsapp: e.target.value })}
                placeholder="(11) 99999-9999"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0D1424] border border-[#D8D0C0] dark:border-slate-700 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
              {formErrors.whatsapp && (
                <p className="text-xs text-rose-600 dark:text-rose-400">{formErrors.whatsapp}</p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="col-span-2 space-y-1.5">
                <label htmlFor="cid-city" className="text-xs font-semibold text-[#0F172A] dark:text-slate-200">
                  Município / Cidade
                </label>
                <input
                  id="cid-city"
                  type="text"
                  value={registration.city}
                  onChange={(e) => setRegistration({ ...registration, city: e.target.value })}
                  placeholder="Ex.: Belo Horizonte"
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0D1424] border border-[#D8D0C0] dark:border-slate-700 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
                {formErrors.city && (
                  <p className="text-xs text-rose-600 dark:text-rose-400">{formErrors.city}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <label htmlFor="cid-uf" className="text-xs font-semibold text-[#0F172A] dark:text-slate-200">
                  UF
                </label>
                <select
                  id="cid-uf"
                  value={registration.state}
                  onChange={(e) => setRegistration({ ...registration, state: e.target.value })}
                  className="w-full min-h-[44px] px-2.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0D1424] border border-[#D8D0C0] dark:border-slate-700 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                >
                  {BRAZIL_STATES.map((uf) => (
                    <option key={uf} value={uf}>
                      {uf}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* LGPD & Minor Protection Controls */}
          <div className="space-y-3 pt-2 border-t border-[#E7E0D3] dark:border-slate-800">
            <label className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={registration.isUnder18}
                onChange={(e) =>
                  setRegistration({ ...registration, isUnder18: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 accent-[#0F766E] rounded"
              />
              <span>
                Sou menor de 18 anos (aplicar trilha Jovens/Yale e salvaguardas do Art. 14 da LGPD com ciência do responsável para sorteios).
              </span>
            </label>

            <label className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={registration.lgpdAccepted}
                onChange={(e) =>
                  setRegistration({ ...registration, lgpdAccepted: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 accent-[#0F766E] rounded"
              />
              <span>
                Concordo em receber meu acesso gratuito e avisos das dinâmicas gamificadas/sorteios, ciente de que minha pesquisa PERMA+V contribui de forma <strong>100% anonimizada</strong> para o Observatório de Bem-Estar do município (LGPD).
              </span>
            </label>
            {formErrors.lgpdAccepted && (
              <p className="text-xs text-rose-600 dark:text-rose-400">
                {formErrors.lgpdAccepted}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Ajustar PERMA+V</span>
            </button>

            <button
              type="submit"
              data-testid="funnel-submit-btn"
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Liberar acesso gratuito e ver resultado</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      )}

      {/* STEP 4: RESULTADO PERSONALIZADO + PRÉVIA DO OBSERVATÓRIO MUNICIPAL */}
      {step === 4 && (
        <div
          data-testid="funnel-result-panel"
          className="p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left 7 cols: Personalized Track */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                Acesso gratuito liberado para {registration.name || "Cidadão"} ·{" "}
                {recommendation.trackBadge}
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white leading-tight text-balance">
                {recommendation.headline}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {recommendation.rationale}
              </p>
            </div>

            {/* Summary KPIs */}
            <div className="grid sm:grid-cols-3 gap-3 py-4 border-y border-[#E7E0D3] dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Seu índice PERMA+V</p>
                <p className="font-mono text-2xl font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                  {recommendation.permaAnalysis.overallPercent}%
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Ponto forte atual</p>
                <p className="text-sm font-semibold text-[#0F172A] dark:text-white mt-1">
                  {recommendation.permaAnalysis.strongest.name}{" "}
                  <span className="font-mono tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                    ({recommendation.permaAnalysis.strongest.percent}%)
                  </span>
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Maior alavanca</p>
                <p className="text-sm font-semibold text-[#0F172A] dark:text-white mt-1">
                  {recommendation.permaAnalysis.priorityLever.name}{" "}
                  <span className="font-mono tabular-nums text-[#D96B16] dark:text-[#F59E0B]">
                    ({recommendation.permaAnalysis.priorityLever.percent}%)
                  </span>
                </p>
              </div>
            </div>

            {/* Micro-practice & Cadence */}
            <div className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
              <p>
                <strong className="text-[#0F172A] dark:text-white">Cadência escolhida:</strong>{" "}
                {recommendation.weeklyCadenceLabel}
              </p>
              <p className="leading-relaxed">
                <strong className="text-[#0F172A] dark:text-white">
                  Sua primeira micro-prática de 60 segundos:
                </strong>{" "}
                {recommendation.immediateMicroPractice}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate(recommendation.startRoute)}
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{recommendation.startCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigate(recommendation.provinhaRoute)}
                className="min-h-[46px] px-4 py-2.5 rounded-xl border border-[#D96B16]/40 text-[#B45309] dark:text-[#F59E0B] hover:bg-amber-50 dark:hover:bg-amber-950/30 text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>Conhecer Provinha e Sorteios</span>
              </button>
            </div>
          </div>

          {/* Right 5 cols: Anonymized Municipal Observatory Preview */}
          <div className="lg:col-span-5 rounded-2xl bg-[#FAF8F3] dark:bg-[#0D1424] border border-[#E2DACB] dark:border-slate-800 p-5 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#B45309] dark:text-[#F59E0B]">
                {observatory.transparencyLabel}
              </p>
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>{observatory.cityLabel}</span>
                </h4>
                <span className="font-mono text-lg font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                  {observatory.overallCityIndexPct}%
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {observatory.sampleNote}
              </p>
            </div>

            <div className="space-y-2.5">
              {observatory.anonymizedIndicators.map((ind) => (
                <div key={ind.key} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700 dark:text-slate-200">
                      {ind.key} · {ind.label}
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#0F172A] dark:text-white">
                      {ind.withUserContributionPct}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0F766E] dark:bg-[#2DD4BF] transition-all duration-300"
                      style={{ width: `${ind.withUserContributionPct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E7E0D3] dark:border-slate-800 space-y-2.5">
              <p className="text-xs font-medium text-slate-700 dark:text-slate-200 flex items-start gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{observatory.topPublicPriority}</span>
              </p>

              <button
                type="button"
                onClick={() => onOpenMunicipalPlaybook(registration.city)}
                className="w-full min-h-[40px] px-4 py-2 rounded-xl bg-[#08151E] hover:bg-slate-800 dark:bg-white dark:text-[#08151E] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ver Plano de Implementação para {registration.city || "seu município"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
