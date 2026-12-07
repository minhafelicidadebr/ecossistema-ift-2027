import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  ExternalLink,
  Gamepad2,
  GraduationCap,
  Palette,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import showcaseAppsImg from "@/assets/images/showcase_brasilia_apps_1796079703847.jpg";
import type {
  BrasiliaSectorId,
  CitizenAgeTrack,
} from "@/lib/brasilia/brasiliaData";
import type { PersonaKnowledgeBlueprint } from "@/lib/brasilia/brasiliaKnowledgeEngine";

interface BrasiliaAppShowcaseSectionProps {
  sectorId: BrasiliaSectorId;
  ageTrack: CitizenAgeTrack;
  blueprint: PersonaKnowledgeBlueprint;
  isDark: boolean;
}

interface ShowcaseAppCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  accessHighlight: string;
  ctaLabel: string;
  route: string;
  externalUrl?: string;
  accentBottomClass: string;
  iconBgClass: string;
  icon: LucideIcon;
}

function buildShowcaseApps(
  sectorId: BrasiliaSectorId,
  ageTrack: CitizenAgeTrack,
  isCitizen: boolean,
): ShowcaseAppCard[] {
  if (isCitizen) {
    const youthFirst = ageTrack === "jovem";
    const youthCard: ShowcaseAppCard = {
      id: "app-jovens",
      eyebrow: "Formação para Jovens · Base Yale",
      title: "Ciência do Bem-Estar para Jovens (5 Módulos)",
      description:
        "Conheça primeiro o plano pedagógico completo e experimente o Módulo 1 livremente. Ao responder à pesquisa científica anônima (3 min), você desbloqueia os Módulos 2 a 5 grátis e já alimenta seu painel.",
      accessHighlight: "Módulo 1 livre · Pesquisa desbloqueia tudo",
      ctaLabel: "Ver plano e começar Módulo 1",
      route: "/ciencia-do-bem-estar",
      accentBottomClass: "border-b-[#0284C7]",
      iconBgClass: "bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
      icon: GraduationCap,
    };

    const formacaoCard: ShowcaseAppCard = {
      id: "app-formacao",
      eyebrow: "Psicologia Positiva & Ciência das Emoções",
      title: "Formação em Ciência da Felicidade (7 Eixos)",
      description:
        "Apresentação clara dos 7 pilares antes de qualquer painel técnico: Módulo 1 aberto para você experimentar e pesquisa rápida de bem-estar para desbloquear gratuitamente os demais eixos.",
      accessHighlight: "Módulo 1 aberto · 9 práticas de laboratório",
      ctaLabel: "Conhecer os 7 Eixos e Módulo 1",
      route: "/ciencia-da-felicidade/curso",
      accentBottomClass: "border-b-[#F59E0B]",
      iconBgClass: "bg-amber-50 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
      icon: Sparkles,
    };

    const forcasCard: ShowcaseAppCard = {
      id: "app-forcas",
      eyebrow: "Autoconhecimento & Talentos Naturais",
      title: "Mapa das Suas 24 Forças Pessoais + Lab",
      description:
        "Descubra seus pontos fortes naturais em 5 minutos e combine com micro-práticas de respiração validada em Stanford, gratidão e equilíbrio emocional para o dia a dia.",
      accessHighlight: "100% gratuito · Resultado visual na hora",
      ctaLabel: "Descobrir minhas 24 Forças",
      route: "/strengths",
      accentBottomClass: "border-b-[#059669]",
      iconBgClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
      icon: Compass,
    };

    const gameCard: ShowcaseAppCard = {
      id: "app-game-escola",
      eyebrow: "Programa Adotado por Escolas & Associações",
      title: "Game da Felicidade · Indique sua Escola",
      description:
        "O Game da Felicidade é ativado institucionalmente por diretores, professores e associações para engajar turmas inteiras e famílias em missões colaborativas de gentileza e convivência.",
      accessHighlight: "Adesão escolar e comunitária",
      ctaLabel: "Ver como a escola adere",
      route: "/escolas",
      externalUrl: "https://gamedafelicidade.com.br",
      accentBottomClass: "border-b-[#0EA5E9]",
      iconBgClass: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300",
      icon: Gamepad2,
    };

    return youthFirst
      ? [youthCard, forcasCard, formacaoCard, gameCard]
      : [formacaoCard, forcasCard, youthCard, gameCard];
  }

  const portalMarcaCard: ShowcaseAppCard = {
    id: "app-portal-sua-marca",
    eyebrow: "Identidade Visual Própria · Contraste Auditado",
    title: "Portal com a Sua Marca · Cidade Feliz",
    description:
      "Envie a logomarca da sua prefeitura, secretaria, escola ou empresa e visualize na hora o portal oficial, os certificados e os dossiês PDF usando as cores reais da sua marca.",
    accessHighlight: "Pronto em minutos · Extrator de cores fiel",
    ctaLabel: "Personalizar com a Sua Marca",
    route: "/cidade-feliz-studio",
    accentBottomClass: "border-b-[#F59E0B]",
    iconBgClass: "bg-amber-50 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
    icon: Palette,
  };

  const gameEscolarCard: ShowcaseAppCard = {
    id: "app-game-institucional",
    eyebrow: "Adesão Institucional · Escolas & Redes",
    title: "Game da Felicidade · Ativação Escolar Oficial",
    description:
      "Conduzido por gestores escolares e professores (não é app isolado para o aluno): a escola adere e ativa missões coletivas de empatia, convivência e cultura de paz com turmas e famílias.",
    accessHighlight: "Gestão escolar + famílias + 17 ODS",
    ctaLabel: "Ver modelo de adesão escolar",
    route: "/escolas",
    externalUrl: "https://gamedafelicidade.com.br",
    accentBottomClass: "border-b-[#059669]",
    iconBgClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    icon: Gamepad2,
  };

  const formacaoInstitucionalCard: ShowcaseAppCard = {
    id: "app-formacao-guiada",
    eyebrow: "Plano Pedagógico + Pesquisa Científica Anônima",
    title: "Formação Ciência da Felicidade & Jovens",
    description:
      "Apresentação clara de módulos e eixos antes do painel: Módulo 1 aberto livremente e liberação gratuita do restante mediante pesquisa de bem-estar (TCLE + LGPD) que alimenta o painel.",
    accessHighlight: "Módulo 1 livre · Base científica sem PII",
    ctaLabel: "Ver plano pedagógico completo",
    route: sectorId === "educacao" ? "/ciencia-do-bem-estar" : "/ciencia-da-felicidade/curso",
    accentBottomClass: "border-b-[#0284C7]",
    iconBgClass: "bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
    icon: GraduationCap,
  };

  const estudioEducadorCard: ShowcaseAppCard = {
    id: "app-estudio-educador",
    eyebrow: "Alívio Docente · 40 Módulos BNCC",
    title: "Estúdio Educador IA · Roteiros Prontos",
    description:
      "Gere apresentações de 15 slides e micro-dinâmicas de 10 minutos alinhadas às 10 Competências Gerais da BNCC e proteção LGPD Art. 14, sem sobrecarregar o professor.",
    accessHighlight: "40 módulos prontos · 10 min/aula",
    ctaLabel: "Abrir Estúdio Educador IA",
    route: "/estudio-educador-ia",
    accentBottomClass: "border-b-[#0EA5E9]",
    iconBgClass: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300",
    icon: Sparkles,
  };

  const hubNr1Card: ShowcaseAppCard = {
    id: "app-vitalos-nr1",
    eyebrow: "Conformidade Legal · ISO 45003 + VitalOS™",
    title: "Playbook NR-1 & VitalOS™ Psicossocial",
    description:
      "Diagnóstico k-anônimo de riscos psicossociais, pesquisa FIB-T (32 perguntas + FIBia) e plano de ação auditável para compor o GRO/PGR de empresas, hospitais e órgãos públicos.",
    accessHighlight: "Sigilo k-anônimo · Pronto p/ auditoria",
    ctaLabel: "Abrir Hub NR-1 / VitalOS™",
    route: "/playbook-nr1",
    externalUrl: "https://vitalos.com.br",
    accentBottomClass: "border-b-[#0284C7]",
    iconBgClass: "bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
    icon: ShieldCheck,
  };

  if (sectorId === "educacao") {
    return [estudioEducadorCard, gameEscolarCard, formacaoInstitucionalCard, portalMarcaCard];
  }
  if (sectorId === "empresas" || sectorId === "saude") {
    return [hubNr1Card, portalMarcaCard, formacaoInstitucionalCard, gameEscolarCard];
  }
  if (sectorId === "sociedade-civil") {
    return [formacaoInstitucionalCard, gameEscolarCard, portalMarcaCard, estudioEducadorCard];
  }
  // Governo
  return [portalMarcaCard, formacaoInstitucionalCard, gameEscolarCard, hubNr1Card];
}

export default function BrasiliaAppShowcaseSection({
  sectorId,
  ageTrack,
  blueprint,
  isDark,
}: BrasiliaAppShowcaseSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const apps = buildShowcaseApps(sectorId, ageTrack, blueprint.isCitizen);

  return (
    <section
      id="vitrine-apps"
      data-testid="brasilia-app-showcase-section"
      className={`scroll-mt-20 border-b transition-colors duration-300 ${
        isDark
          ? "border-white/10 bg-[#080E1A] text-slate-100"
          : "border-slate-200/90 bg-white text-slate-900"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        {/* Top Editorial Banner + Cinema Showcase Photograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <p
              className={`text-xs font-semibold ${
                isDark ? "text-amber-300" : "text-sky-800"
              }`}
            >
              Vitrine Especial do Ecossistema · {blueprint.personaBadgeLabel}
            </p>
            <h2
              className={`text-2xl sm:text-4xl font-bold tracking-tight [text-wrap:balance] ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              {blueprint.isCitizen
                ? "Conheça primeiro o plano pedagógico de cada aplicativo — sem cair em telas confusas"
                : "Todos os aplicativos do ecossistema conectados em uma jornada clara de adesão"}
            </h2>
            <p
              className={`text-sm sm:text-base leading-relaxed ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {blueprint.isCitizen
                ? "Cada trilha começa explicando o que você vai aprender no Módulo 1 aberto. Para liberar o curso completo gratuitamente, basta responder à pesquisa científica anônima (3 min) — que já alimenta seu painel pessoal."
                : "Do primeiro diagnóstico ao Portal com a Sua Marca e à adesão escolar do Game da Felicidade: cada solução tem entrada guiada, consentimento ético LGPD e impacto mensurável em Brasília-DF."}
            </p>
          </div>

          <div
            className={`lg:col-span-6 rounded-2xl overflow-hidden border border-b-[3px] border-b-[#0369A1] shadow-md ${
              isDark ? "border-white/15 bg-[#0D1526]" : "border-slate-200/90 bg-slate-100"
            }`}
          >
            <div className="aspect-[16/9] w-full relative">
              {!heroImgFailed ? (
                <img
                  src={showcaseAppsImg}
                  alt="Estudantes, educadores e famílias utilizando o ecossistema digital de bem-estar em espaço ensolarado de Brasília-DF"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0B2545] via-[#0369A1] to-[#0F766E] p-6 flex items-end text-white text-sm font-semibold">
                  Ecossistema Integrado de Bem-Estar · Brasília-DF
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent"
              />
              <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-white/95">
                Ecossistema Cidade Feliz Brasília-DF · Módulo 1 livre + Pesquisa científica anônima (LGPD)
              </p>
            </div>
          </div>
        </div>

        {/* 4 Signature App Cards with 3px Brand-Colored Bottom Accent + Soft Shadow */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {apps.map((app) => {
            const Icon = app.icon;
            return (
              <article
                key={app.id}
                data-testid={`showcase-app-card-${app.id}`}
                className={`rounded-2xl border border-b-[3px] ${app.accentBottomClass} p-5 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ${
                  isDark
                    ? "border-white/10 bg-[#0D1526]"
                    : "border-slate-200/90 bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-9 h-9 rounded-xl inline-flex items-center justify-center shrink-0 ${app.iconBgClass}`}
                      aria-hidden="true"
                    >
                      <Icon className="w-4.5 h-4.5" />
                    </span>
                    <span
                      className={`text-[11px] font-semibold text-right leading-tight ${
                        isDark ? "text-emerald-300" : "text-emerald-700"
                      }`}
                    >
                      {app.accessHighlight}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-[11px] font-semibold ${
                      isDark ? "text-amber-300" : "text-sky-800"
                    }`}
                  >
                    {app.eyebrow}
                  </p>

                  <h3
                    className={`mt-1 text-base font-bold leading-snug ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    {app.title}
                  </h3>

                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {app.description}
                  </p>
                </div>

                <div
                  className={`mt-4 pt-3.5 border-t flex flex-wrap items-center justify-between gap-2 ${
                    isDark ? "border-white/10" : "border-slate-200/80"
                  }`}
                >
                  <Link
                    to={app.route}
                    className={`text-xs font-semibold inline-flex items-center gap-1 underline underline-offset-4 ${
                      isDark ? "text-amber-300 hover:text-amber-200" : "text-sky-800 hover:text-sky-950"
                    }`}
                  >
                    <span>{app.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>

                  {app.externalUrl && (
                    <a
                      href={app.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-[11px] font-medium inline-flex items-center gap-1 ${
                        isDark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"
                      }`}
                    >
                      <span>Site</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
