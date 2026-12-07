import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import studioGuiaHabitosImg from "@/assets/images/studio_guia_habitos_1795302730068.jpg";
import ModularSaasConfigurator from "@/components/unified-home/ModularSaasConfigurator";

const FAQ_ITEMS = [
  {
    q: "Posso contratar apenas o NR-1 da Felicidade (ou apenas 1 dos apps educacionais) com autonomia?",
    a: "Sim. Os 3 aplicativos possuem áreas reservadas, backends e governanças independentes. Você pode contratar apenas 1 aplicativo de forma totalmente autônoma ou combinar 2 apps (-15%) ou os 3 apps na Suite 360º (-25%) no configurador acima.",
  },
  {
    q: "Preciso criar duas contas para usar Ciência do Bem-Estar Educacional e o Curso 7 Eixos?",
    a: "Não. Os dois aplicativos educacionais funcionam com login unificado, enquanto o NR-1 da Felicidade mantém workspace e backend corporativos reservados em /playbook-nr1 para máxima separação técnica e conformidade LGPD.",
  },
  {
    q: "O que é a Pesquisa de Bem-Estar Estudantil e sua inspiração no modelo PERMA?",
    a: "É uma versão educacional simplificada inspirada no Modelo teórico PERMA — Martin Seligman (2011), estrutura da Psicologia Positiva sobre florescimento humano e bem-estar, acrescida da dimensão de Vitalidade (+V). Em poucos minutos você visualiza seu radar nos 6 pilares e recebe um plano prático em PDF.",
  },
  {
    q: "Quanto tempo por dia preciso para sentir benefícios reais?",
    a: "O ecossistema foi desenhado para caber na vida real: 5 minutos por dia nas micro-práticas combinados com 20 a 30 minutos semanais em um eixo do curso já constroem consistência mensurável.",
  },
  {
    q: "Isso é autoajuda genérica ou baseado em ciência real?",
    a: "Todo o conteúdo é ancorado em Psicologia Positiva, Teoria da Autodeterminação e literatura científica revisada por pares (como OMS, Estudo de Harvard, Barbara Fredrickson, Schonert-Reichl e Nature/Scientific Reports). A plataforma é educacional e não substitui atendimento psicológico ou médico.",
  },
  {
    q: "Como a plataforma protege dados de estudantes e menores na escola?",
    a: "Seguimos a LGPD Art. 14 com consentimento parental explícito, separação de papéis e indicadores escolares exclusivamente agregados com supressão de células pequenas — garantindo que nenhum dado emocional individual seja exposto à gestão.",
  },
  {
    q: "Posso começar de graça e cancelar a assinatura se assinar depois?",
    a: "Sim. A conta inicial é gratuita e não exige cartão de crédito. Caso opte pela assinatura individual, você pode cancelar de forma simples a qualquer momento.",
  },
];

export default function ValueLadderAndLeadSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // 2-Step Progressive Lead Capture state
  const [step, setStep] = useState<1 | 2>(1);
  const [segment, setSegment] = useState<"individual" | "school" | "company">("individual");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [city, setCity] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleStep1Next = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || !email.trim().includes("@")) {
      setErrorMsg("Preencha seu nome e um e-mail válido para avançar.");
      return;
    }
    setStep(2);
  };

  const handleFinalSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!consent) {
      setErrorMsg("Confirme o consentimento LGPD para concluirmos o envio do Guia.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from("leads").insert({
        name: name.trim(),
        email: email.trim(),
        organization: organization.trim() || null,
        segment,
        city: city.trim() || null,
      });
      if (error) throw error;
      setSubmitted(true);
    } catch {
      setErrorMsg("Não foi possível concluir agora. Tente novamente em instantes.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* BAND 6: Joyful Solar Gold & Rose Value Ladder + FAQ */}
      <section
        id="planos"
        aria-labelledby="planos-heading"
        className="py-20 sm:py-28 bg-joy-gold-rose"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Interactive Modular 1/2/3-App SaaS Configurator */}
          <ModularSaasConfigurator />

          {/* Quick Free Entry Strip (Preserves zero-friction onboarding) */}
          <div className="rounded-2xl bg-white/90 dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#D96B16] dark:text-[#F59E0B]">
                Entrada sem risco · Teste gratuito imediato
              </p>
              <p className="text-sm text-[#334155] dark:text-slate-200">
                Prefere experimentar antes de escolher um plano? Explore os módulos demonstrativos
                educacionais ou o console piloto NR-1 sem cartão de crédito.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                to="/auth?redirect=/inicio"
                className="min-h-[42px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                Conta gratuita educacional <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/playbook-nr1/demo"
                className="min-h-[42px] px-4 rounded-xl border border-[#D9D0C1] dark:border-slate-700 text-[#162033] dark:text-white hover:bg-[#F4EFE6] dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                Console Piloto NR-1 <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF]">
                Dúvidas Frequentes
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162033] dark:text-white leading-snug">
                Transparência total antes de você começar
              </h3>
              <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                Respostas diretas sobre conta unificada, Psicologia Positiva, privacidade LGPD e uso
                no celular.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E4DDD0] dark:divide-slate-800 border-y border-[#E4DDD0] dark:border-slate-800 bg-white/75 dark:bg-[#161C29]/75 rounded-2xl px-6">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[56px] py-4 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-ui text-sm sm:text-base font-semibold text-[#162033] dark:text-white">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#0F766E]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 7: Crisp White Knowledge Grid Progressive 2-Step Lead Capture + Studio Photo */}
      <section
        id="captacao-leads"
        aria-labelledby="leads-heading"
        className="relative py-20 sm:py-28 bg-white-knowledge-grid text-[#162033] dark:text-[#F6F2EB] border-t border-slate-200/80 dark:border-[#273043] overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(6,182,212,0.08),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(236,72,153,0.07),transparent_55%)] pointer-events-none"
          aria-hidden
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy + Editorial Studio Still-Life */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF]">
                  Material Gratuito · Ciência da Felicidade na Prática
                </p>
                <h2
                  id="leads-heading"
                  className="font-editorial text-3xl sm:text-4xl lg:text-[2.55rem] font-semibold tracking-tight leading-[1.12] [text-wrap:balance]"
                >
                  Receba o Guia Prático da Felicidade + Mapa dos 7 Eixos no seu e-mail.
                </h2>
                <p className="text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  Um roteiro claro de Psicologia Positiva para dar o primeiro passo hoje — seja na
                  sua rotina pessoal, em um piloto escolar ou com a sua equipe.
                </p>
              </div>

              {/* Studio Editorial Workbook Photo */}
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2A3347]">
                <img
                  src={studioGuiaHabitosImg}
                  alt="Caderno aberto de hábitos de bem-estar, caneta dourada, xícara de chá e ramo de eucalipto sob luz solar de estúdio"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <ul className="space-y-2.5 text-sm text-[#334155] dark:text-slate-200">
                {[
                  "Checklist científico de 7 micro-práticas aplicáveis em 5 minutos por dia",
                  "Explicação visual simples dos 6 pilares do bem-estar (modelo PERMA+V)",
                  "Para escolas: resumo executivo de implantação segura sob LGPD Art. 14",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-1" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#64748B] dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" /> 100% aderente à LGPD
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#D96B16]" /> Sem spam · descadastro em 1 clique
                </span>
              </div>
            </div>

            {/* Right Luminous Ivory 2-Step Form Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] p-6 sm:p-8 shadow-[0_18px_44px_rgba(22,32,51,0.06)]">
                {submitted ? (
                  <div className="py-6 space-y-5 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#0F766E]/15 border border-[#0F766E]/35 text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-editorial text-2xl font-semibold">
                        Cadastro confirmado com sucesso
                      </h3>
                      <p className="text-sm text-[#4A5568] dark:text-slate-300 max-w-md mx-auto">
                        Obrigado, {name.split(" ")[0]}! Seu pedido do Guia Prático da Ciência da
                        Felicidade + Mapa dos 7 Eixos foi registrado. Você já pode explorar a
                        plataforma gratuita agora:
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                      <Link
                        to="/auth?redirect=/inicio"
                        className="min-h-[48px] px-6 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        Abrir conta gratuita agora <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to="/ciencia-da-felicidade/eixo-1"
                        className="min-h-[48px] px-5 rounded-xl border border-[#D9D0C1] dark:border-slate-700 hover:bg-[#F4EFE6] dark:hover:bg-slate-800 text-sm font-semibold inline-flex items-center justify-center transition-colors"
                      >
                        Explorar Eixo 1
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Step indicator */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                        Passo {step} de 2
                      </span>
                      <span className="font-mono font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                        {step === 1 ? "Seu perfil e contato" : "Personalização e LGPD"}
                      </span>
                    </div>

                    <div className="h-1.5 rounded-full bg-[#EFE7DA] dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#10B981] origin-left transition-transform duration-300"
                        style={{ transform: `scaleX(${step === 1 ? 0.5 : 1})` }}
                      />
                    </div>

                    {step === 1 ? (
                      <form onSubmit={handleStep1Next} className="space-y-4">
                        <div className="space-y-1.5">
                          <span className="text-xs font-semibold text-[#334155] dark:text-slate-200 block">
                            Qual melhor descreve seu objetivo?
                          </span>
                          <div className="grid grid-cols-3 gap-2">
                            {(
                              [
                                { id: "individual", label: "Pessoal / Família" },
                                { id: "school", label: "Escola / Rede" },
                                { id: "company", label: "Empresa / RH" },
                              ] as const
                            ).map((seg) => (
                              <button
                                key={seg.id}
                                type="button"
                                onClick={() => setSegment(seg.id)}
                                className={`min-h-[44px] px-2 rounded-xl text-xs font-semibold border transition-colors ${
                                  segment === seg.id
                                    ? "bg-[#0F766E] border-[#0F766E] text-white"
                                    : "bg-[#FAF7F2] dark:bg-[#121620] border-[#D9D0C1] dark:border-slate-700 text-[#334155] dark:text-slate-300 hover:border-[#0F766E]"
                                }`}
                              >
                                {seg.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="lead-name" className="text-xs font-semibold text-[#334155] dark:text-slate-200 block">
                            Nome completo
                          </label>
                          <input
                            id="lead-name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Como prefere ser chamado(a)?"
                            className="w-full min-h-[48px] rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#D9D0C1] dark:border-slate-700 px-4 text-sm text-[#162033] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="lead-email" className="text-xs font-semibold text-[#334155] dark:text-slate-200 block">
                            E-mail principal
                          </label>
                          <input
                            id="lead-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="voce@exemplo.com.br"
                            className="w-full min-h-[48px] rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#D9D0C1] dark:border-slate-700 px-4 text-sm text-[#162033] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                          />
                        </div>

                        {errorMsg && (
                          <p role="alert" className="text-xs text-rose-700 dark:text-rose-400 font-medium">
                            {errorMsg}
                          </p>
                        )}

                        <button
                          type="submit"
                          className="w-full min-h-[50px] rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                        >
                          Continuar para liberar o Guia <ArrowRight className="w-4 h-4" />
                        </button>
                      </form>
                    ) : (
                      <form onSubmit={handleFinalSubmit} className="space-y-4">
                        <div className="space-y-1.5">
                          <label htmlFor="lead-org" className="text-xs font-semibold text-[#334155] dark:text-slate-200 block">
                            {segment === "school"
                              ? "Nome da escola ou rede (opcional)"
                              : segment === "company"
                                ? "Nome da empresa ou organização (opcional)"
                                : "Instituição ou projeto (opcional)"}
                          </label>
                          <input
                            id="lead-org"
                            type="text"
                            value={organization}
                            onChange={(e) => setOrganization(e.target.value)}
                            placeholder="Ex.: Colégio Horizonte / Projeto Bem-Estar"
                            className="w-full min-h-[48px] rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#D9D0C1] dark:border-slate-700 px-4 text-sm text-[#162033] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="lead-city" className="text-xs font-semibold text-[#334155] dark:text-slate-200 block">
                            Cidade / UF (opcional)
                          </label>
                          <input
                            id="lead-city"
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Ex.: Brasília / DF"
                            className="w-full min-h-[48px] rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#D9D0C1] dark:border-slate-700 px-4 text-sm text-[#162033] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                          />
                        </div>

                        <label className="flex items-start gap-3 rounded-xl bg-[#FAF7F2] dark:bg-[#121620] border border-[#E4DDD0] dark:border-slate-700 p-3.5 text-xs text-[#4A5568] dark:text-slate-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={consent}
                            onChange={(e) => setConsent(e.target.checked)}
                            className="mt-0.5 rounded border-[#D9D0C1]"
                          />
                          <span>
                            Autorizo o Instituto Felicidade para Todos a enviar o Guia Prático da
                            Ciência da Felicidade + Mapa dos 7 Eixos e informações sobre os
                            aplicativos, em conformidade com a LGPD.
                          </span>
                        </label>

                        {errorMsg && (
                          <p role="alert" className="text-xs text-rose-700 dark:text-rose-400 font-medium">
                            {errorMsg}
                          </p>
                        )}

                        <div className="flex gap-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              setStep(1);
                              setErrorMsg(null);
                            }}
                            className="min-h-[50px] px-4 rounded-xl border border-[#D9D0C1] dark:border-slate-700 text-[#162033] dark:text-slate-200 hover:bg-[#F4EFE6] dark:hover:bg-slate-800 text-xs font-semibold transition-colors"
                          >
                            Voltar
                          </button>
                          <button
                            type="submit"
                            disabled={submitting}
                            className="flex-1 min-h-[50px] rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                          >
                            {submitting ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <>
                                Receber Guia Gratuito <ArrowRight className="w-4 h-4" />
                              </>
                            )}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
