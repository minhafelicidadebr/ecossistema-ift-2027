import { useEffect, useState, type FormEvent } from "react";
import {
  Check,
  ChevronDown,
  Copy,
  Loader2,
  RotateCcw,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  CAMPAIGN_CHANNEL_OPTIONS,
  type CopyCampaignChannel,
  type CustomNarrativeOverride,
  type SectorNeuromarketingNarrative,
} from "@/lib/brasilia/neuromarketingCopySkill";
import type { BrasiliaSectorId, CitizenAgeTrack } from "@/lib/brasilia/brasiliaData";
import type { PersonaKnowledgeBlueprint } from "@/lib/brasilia/brasiliaKnowledgeEngine";

interface BrasiliaNeuromarketingStudioProps {
  sectorId: BrasiliaSectorId;
  ageTrack: CitizenAgeTrack;
  raId: string;
  blueprint: PersonaKnowledgeBlueprint;
  narrative: SectorNeuromarketingNarrative;
  activeOverride: CustomNarrativeOverride | null;
  onApplyOverride: (override: CustomNarrativeOverride | null) => void;
  isDark: boolean;
}

export default function BrasiliaNeuromarketingStudio({
  sectorId,
  ageTrack,
  raId,
  blueprint,
  narrative,
  activeOverride,
  onApplyOverride,
  isDark,
}: BrasiliaNeuromarketingStudioProps) {
  const [openQuestionIdx, setOpenQuestionIdx] = useState<number>(0);
  const [channel, setChannel] = useState<CopyCampaignChannel>(
    blueprint.isCitizen ? "whatsapp-convite" : "landing",
  );
  const [orgName, setOrgName] = useState("");
  const [audienceGoal, setAudienceGoal] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [generated, setGenerated] = useState<CustomNarrativeOverride | null>(null);
  const [copiedCampaign, setCopiedCampaign] = useState(false);

  // Reset channel safely when switching between Citizen and Institutional personas
  useEffect(() => {
    setChannel(blueprint.isCitizen ? "whatsapp-convite" : "landing");
    setGenerated(null);
    setErrorMsg(null);
  }, [blueprint.isCitizen, sectorId, ageTrack]);

  const channelOptions = blueprint.isCitizen
    ? [
        {
          id: "whatsapp-convite" as CopyCampaignChannel,
          label: "Convite WhatsApp / Família",
          description: "Mensagem acolhedora para convidar familiares ou amigos",
        },
        {
          id: "campanha-interna" as CopyCampaignChannel,
          label: "Grupo do Condomínio / Amigos",
          description: "Texto curto para mobilizar vizinhos ou turma de estudos",
        },
        {
          id: "landing" as CopyCampaignChannel,
          label: "Mensagem para esta Página",
          description: "Adapta o título e o convite no topo desta tela",
        },
      ]
    : CAMPAIGN_CHANNEL_OPTIONS;

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsGenerating(true);

    try {
      const response = await fetch("/api/brasilia/neuromarketing-copy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sectorId,
          ageTrack,
          raId,
          organizationName: orgName.trim(),
          audienceGoal: audienceGoal.trim(),
          channel,
        }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        narrative?: CustomNarrativeOverride;
        error?: string;
      };
      if (!response.ok || !payload.ok || !payload.narrative) {
        setErrorMsg(
          payload.error ||
            "Não foi possível personalizar a mensagem agora. Tente novamente em instantes.",
        );
        return;
      }
      setGenerated(payload.narrative);
      if (channel === "landing") {
        onApplyOverride(payload.narrative);
      }
    } catch {
      setErrorMsg("Erro de rede ao conectar à Skill de Redação Personalizada.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyCampaign = async () => {
    if (!generated?.campaignMessageReady) return;
    try {
      await navigator.clipboard.writeText(generated.campaignMessageReady);
      setCopiedCampaign(true);
      window.setTimeout(() => setCopiedCampaign(false), 2200);
    } catch {
      setCopiedCampaign(false);
    }
  };

  return (
    <section
      id="neuro-conversao"
      data-testid="brasilia-neuromarketing-section"
      className={`scroll-mt-20 border-t transition-colors duration-300 ${
        isDark
          ? "border-white/10 bg-[#0A101C] text-slate-100"
          : "border-slate-200/90 bg-white text-slate-900"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 space-y-14">
        {/* Part 1: 3 Neurolearning Key Questions + Pre-Emptive Objection Busters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 3 Neurolearning Questions */}
          <div className="lg:col-span-6 space-y-4">
            <p
              className={`text-xs font-semibold ${
                isDark ? "text-amber-300" : "text-sky-800"
              }`}
            >
              {blueprint.isCitizen
                ? `Neuroaprendizagem · Por que isso faz sentido para você`
                : `Neuroaprendizagem · Por que isso importa em ${narrative.raDisplayLabel}`}
            </p>
            <h2
              className={`text-2xl sm:text-3xl font-bold tracking-tight [text-wrap:balance] ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              {blueprint.isCitizen
                ? "Três perguntas sinceras antes de começar sua jornada"
                : "Três perguntas essenciais antes de decidir pela adesão"}
            </h2>
            <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
              Respostas diretas ancoradas em evidências científicas verificadas para{" "}
              <strong className={isDark ? "text-white" : "text-slate-900"}>
                {blueprint.personaShortLabel}
              </strong>
              .
            </p>

            <div className="space-y-3 pt-2">
              {narrative.neuroQuestions.map((item, idx) => {
                const isOpen = openQuestionIdx === idx;
                return (
                  <div
                    key={item.question}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? isDark
                          ? "border-amber-400/50 bg-[#0E1626]"
                          : "border-sky-600/45 bg-[#F8FAFC]"
                        : isDark
                          ? "border-white/10 bg-[#0D1422]"
                          : "border-slate-200 bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenQuestionIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[52px] px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span
                        className={`text-sm sm:text-base font-bold leading-snug ${
                          isDark ? "text-white" : "text-slate-950"
                        }`}
                      >
                        {idx + 1}. {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        } ${isDark ? "text-slate-400" : "text-slate-500"}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 space-y-2">
                        <p
                          className={`text-sm leading-relaxed ${
                            isDark ? "text-slate-300" : "text-slate-700"
                          }`}
                        >
                          {item.insightAnswer}
                        </p>
                        <p
                          className={`text-xs font-medium ${
                            isDark ? "text-amber-300" : "text-sky-800"
                          }`}
                        >
                          Fonte verificada: {item.evidenceTag}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3 Pre-Emptive Objection Busters */}
          <div className="lg:col-span-6 space-y-4">
            <p
              className={`text-xs font-semibold ${
                isDark ? "text-emerald-300" : "text-emerald-800"
              }`}
            >
              Clareza & Transparência · {narrative.neuroAngleName}
            </p>
            <h3
              className={`text-2xl sm:text-3xl font-bold tracking-tight [text-wrap:balance] ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              As 3 dúvidas mais comuns de {blueprint.personaShortLabel} — sem rodeios
            </h3>
            <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
              {blueprint.isCitizen
                ? "Respostas honestas sobre tempo, ciência de verdade e privacidade dos seus dados."
                : "Transparência operacional sobre tempo, rigor científico e conformidade."}
            </p>

            <div className="space-y-3 pt-2">
              {narrative.objectionBusters.map((item) => (
                <article
                  key={item.objection}
                  className={`rounded-2xl border p-5 ${
                    isDark
                      ? "border-white/10 bg-[#0E1626]"
                      : "border-slate-200/90 bg-[#FAF9F6]"
                  }`}
                >
                  <h4
                    className={`text-sm sm:text-base font-bold ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    {item.objection}
                  </h4>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    {item.reframe}
                  </p>
                  <p
                    className={`mt-2.5 text-xs font-semibold ${
                      isDark ? "text-emerald-300" : "text-emerald-800"
                    }`}
                  >
                    Garantia verificada · {item.proofAnchor}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Part 2: Interactive AI Invitation / Neuromarketing Copy Studio (Adapted per Persona) */}
        <div
          className={`rounded-3xl border p-6 sm:p-8 ${
            isDark
              ? "border-white/15 bg-[#0D1526]"
              : "border-slate-200 bg-[#F8FAFC]"
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-white/10">
            <div className="max-w-2xl">
              <div
                className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                  isDark ? "text-amber-300" : "text-sky-800"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {blueprint.isCitizen
                    ? "Gerador de Convite Empático com IA"
                    : "Skill de Neuromarketing Ético & Copywriting de Adesão"}
                </span>
              </div>
              <h3
                className={`mt-2 text-xl sm:text-2xl font-bold tracking-tight [text-wrap:balance] ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                {blueprint.isCitizen
                  ? `Crie um convite acolhedor para compartilhar com sua família, amigos ou vizinhos`
                  : `Gere redações persuasivas sob medida para mobilizar sua comunidade em ${narrative.raDisplayLabel}`}
              </h3>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {blueprint.isCitizen
                  ? "Gere em segundos uma mensagem curta e carinhosa para convidar quem você gosta a fazer o diagnóstico gratuito de bem-estar ou participar de uma caminhada no parque."
                  : "Aplique comunicação ética baseada em evidências (Equação de Valor + PAA v4.0) para engajar seu público — e aplique o resultado ao vivo nesta página."}
              </p>
            </div>

            {activeOverride && (
              <button
                type="button"
                onClick={() => onApplyOverride(null)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  isDark
                    ? "border-white/15 bg-white/5 text-slate-200 hover:text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:text-slate-950"
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restaurar narrativa padrão</span>
              </button>
            )}
          </div>

          <form onSubmit={handleGenerate} className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 space-y-4">
              <div>
                <span
                  className={`block text-xs font-semibold mb-2 ${
                    isDark ? "text-slate-200" : "text-slate-800"
                  }`}
                >
                  Escolha o formato do convite
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {channelOptions.map((opt) => {
                    const selected = channel === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setChannel(opt.id)}
                        className={`min-h-[54px] text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                          selected
                            ? isDark
                              ? "border-amber-400 bg-amber-400/15 text-white"
                              : "border-sky-700 bg-sky-50 text-slate-950"
                            : isDark
                              ? "border-white/10 bg-[#080E1A] text-slate-300 hover:border-white/25"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                        }`}
                      >
                        <span className="block text-xs font-bold">{opt.label}</span>
                        <span
                          className={`block text-[11px] mt-0.5 leading-snug ${
                            isDark ? "text-slate-400" : "text-slate-500"
                          }`}
                        >
                          {opt.description}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="neuro-org-name"
                  className={`block text-xs font-semibold mb-1.5 ${
                    isDark ? "text-slate-200" : "text-slate-800"
                  }`}
                >
                  {blueprint.isCitizen
                    ? "Grupo, família ou condomínio (opcional)"
                    : "Nome da escola, empresa, instituição ou órgão (opcional)"}
                </label>
                <input
                  id="neuro-org-name"
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder={
                    blueprint.isCitizen
                      ? `Ex: Grupo da família / Condomínio em ${narrative.raDisplayLabel}`
                      : `Ex: Unidade em ${narrative.raDisplayLabel}`
                  }
                  className={`w-full min-h-[42px] px-3.5 py-2 rounded-xl border text-sm ${
                    isDark
                      ? "bg-[#080E1A] border-white/15 text-white placeholder:text-slate-500"
                      : "bg-white border-slate-300 text-slate-900 placeholder:text-slate-400"
                  }`}
                />
              </div>

              <div>
                <label
                  htmlFor="neuro-goal"
                  className={`block text-xs font-semibold mb-1.5 ${
                    isDark ? "text-slate-200" : "text-slate-800"
                  }`}
                >
                  {blueprint.isCitizen
                    ? "Qual o objetivo do convite? (opcional)"
                    : "Principal desafio ou meta de adesão (opcional)"}
                </label>
                <textarea
                  id="neuro-goal"
                  rows={2}
                  value={audienceGoal}
                  onChange={(e) => setAudienceGoal(e.target.value)}
                  placeholder={
                    blueprint.isCitizen
                      ? "Ex: Convidar amigos para descobrir suas 24 forças pessoais ou fazer uma caminhada no parque"
                      : `Ex: Engajar a equipe de ${narrative.raDisplayLabel} na primeira semana de diagnóstico`
                  }
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm resize-none ${
                    isDark
                      ? "bg-[#080E1A] border-white/15 text-white placeholder:text-slate-500"
                      : "bg-white border-slate-300 text-slate-900 placeholder:text-slate-400"
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={isGenerating}
                data-testid="generate-neuromarketing-copy-btn"
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Escrevendo mensagem personalizada...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {blueprint.isCitizen
                        ? "Gerar Convite Personalizado com IA"
                        : "Gerar Redação de Adesão com IA"}
                    </span>
                  </>
                )}
              </button>

              {errorMsg && (
                <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {errorMsg}
                </p>
              )}
            </div>

            {/* Preview / Output Pane */}
            <div
              className={`lg:col-span-7 rounded-2xl border p-5 sm:p-6 flex flex-col justify-between ${
                isDark
                  ? "border-white/10 bg-[#080E1A]"
                  : "border-slate-200 bg-white"
              }`}
            >
              {generated ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                      Mensagem gerada · {generated.organizationName}
                    </span>
                    <button
                      type="button"
                      onClick={() => onApplyOverride(generated)}
                      className={`font-semibold underline underline-offset-4 cursor-pointer ${
                        isDark ? "text-amber-300" : "text-sky-800"
                      }`}
                    >
                      Aplicar no topo da página
                    </button>
                  </div>

                  <div>
                    <p className={`text-xs font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      Título sugerido
                    </p>
                    <p className={`mt-1 text-lg font-bold ${isDark ? "text-white" : "text-slate-950"}`}>
                      {generated.heroHeadline}
                    </p>
                    <p className={`mt-1.5 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                      {generated.heroSubheadline}
                    </p>
                  </div>

                  <div
                    className={`rounded-xl border p-4 ${
                      isDark
                        ? "border-white/10 bg-[#0E1626]"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold">
                        Texto pronto para copiar ({channel})
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyCampaign}
                        className={`text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                          isDark ? "text-amber-300" : "text-sky-800"
                        }`}
                      >
                        {copiedCampaign ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copiar texto</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p
                      className={`text-sm whitespace-pre-line leading-relaxed ${
                        isDark ? "text-slate-200" : "text-slate-700"
                      }`}
                    >
                      {generated.campaignMessageReady}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className={`text-xs font-semibold ${isDark ? "text-amber-300" : "text-sky-800"}`}>
                    Prévia ativa para {blueprint.personaShortLabel}
                  </p>
                  <p className={`text-lg font-bold leading-snug ${isDark ? "text-white" : "text-slate-950"}`}>
                    “{narrative.heroHeadline}”
                  </p>
                  <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                    <strong>Por que agir hoje faz diferença:</strong> {narrative.costOfInactionHook}
                  </p>
                  <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                    <strong>Próximo passo recomendado:</strong> {narrative.primaryCtaLabel}
                  </p>
                  <p className={`text-xs pt-2 border-t ${isDark ? "border-white/10 text-slate-400" : "border-slate-200 text-slate-500"}`}>
                    {blueprint.isCitizen
                      ? "Preencha o grupo ou objetivo ao lado para criar um convite pronto para WhatsApp e compartilhar ciência do bem-estar com quem você gosta."
                      : "Preencha o nome da sua instituição ao lado para gerar uma peça pronta para WhatsApp, ofício ou aplicar ao vivo no topo desta página."}
                  </p>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
