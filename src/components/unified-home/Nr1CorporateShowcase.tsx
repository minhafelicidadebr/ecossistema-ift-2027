import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Battery,
  BookOpen,
  Building2,
  ClipboardCheck,
  Clock,
  Coins,
  Compass,
  FileSpreadsheet,
  HeartHandshake,
  Lock,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  UserCheck,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import nr1HomeShowcaseImg from "@/assets/images/nr1_home_showcase_1795443847170.jpg";

interface PlaybookDriverPreview {
  slug: string;
  namePt: string;
  cluster: "lideranca" | "carga" | "cultura" | "autonomia";
  icon: LucideIcon;
  pain: string;
  action: string;
  outcome: string;
}

const DRIVER_CLUSTERS: ReadonlyArray<{
  id: PlaybookDriverPreview["cluster"];
  label: string;
}> = [
  { id: "lideranca", label: "Liderança & Confiança" },
  { id: "carga", label: "Carga & Energia" },
  { id: "cultura", label: "Propósito & Cultura" },
  { id: "autonomia", label: "Autonomia & Justiça" },
];

const TWELVE_DRIVERS: readonly PlaybookDriverPreview[] = [
  {
    slug: "management",
    namePt: "01. Gestão & Liderança",
    cluster: "lideranca",
    icon: Users,
    pain: "Lideranças sobrecarregadas sem preparo emocional multiplicam conflitos e afastamentos.",
    action: "Capacitação de gestores em saúde mental no trabalho, escuta ativa e inteligência emocional.",
    outcome: "Equipes mais estáveis e redução de conflitos recorrentes.",
  },
  {
    slug: "trust",
    namePt: "02. Confiança",
    cluster: "lideranca",
    icon: Shield,
    pain: "Medo de falar a verdade esconde falhas operacionais e silencia riscos psicossociais.",
    action: "Clima de segurança psicológica, conversas 1:1 de melhoria e canais seguros de diálogo.",
    outcome: "Prevenção precoce de crises e comunicação transparente.",
  },
  {
    slug: "support",
    namePt: "03. Suporte & Recursos",
    cluster: "lideranca",
    icon: HeartHandshake,
    pain: "Cobrança alta sem suporte real de equipe e liderança acelera o esgotamento.",
    action: "Liderança pró-social, redes de apoio entre pares e equilíbrio vida-trabalho.",
    outcome: "Resiliência coletiva e menor incidência de afastamentos.",
  },
  {
    slug: "stress",
    namePt: "04. Estresse & Carga",
    cluster: "carga",
    icon: Zap,
    pain: "Metas irreais e ritmo crônico de urgência geram burnout e passivos trabalhistas na NR-1.",
    action: "Redesenho de processos e prevenção multinível diretamente nas causas-raiz do estresse.",
    outcome: "Redução mensurável de estresse ocupacional e absenteísmo.",
  },
  {
    slug: "energy",
    namePt: "05. Energia & Recuperação",
    cluster: "carga",
    icon: Battery,
    pain: "Jornadas exaustivas sem pausas reais corroem foco, qualidade e segurança operacional.",
    action: "Melhoria das condições estruturais de trabalho aliada a ciclos reais de recuperação.",
    outcome: "Mais vitalidade, atenção plena e menos erros evitáveis.",
  },
  {
    slug: "flexibility",
    namePt: "06. Flexibilidade",
    cluster: "carga",
    icon: Clock,
    pain: "Rigidez excessiva e hiperconexão fora do expediente drenam o engajamento.",
    action: "Políticas claras de desconexão digital, ergonomia e organização inteligente do tempo.",
    outcome: "Aumento de retenção e equilíbrio sustentável.",
  },
  {
    slug: "inclusion_belonging",
    namePt: "07. Inclusão & Pertencimento",
    cluster: "cultura",
    icon: UserCheck,
    pain: "Exclusão silenciosa e assédio moral geram rotatividade alta e risco jurídico grave.",
    action: "Cultura de respeito, voz ativa nas decisões e mitigação estrutural de vieses.",
    outcome: "Ambiente psicologicamente seguro e marca empregadora forte.",
  },
  {
    slug: "purpose",
    namePt: "08. Propósito & Sentido",
    cluster: "cultura",
    icon: Compass,
    pain: "Trabalhar no piloto automático sem enxergar impacto destrói a motivação diária.",
    action: "Conexão tangível entre tarefas cotidianas, clientes reais e missão da empresa.",
    outcome: "Engajamento autêntico e senso de pertencimento.",
  },
  {
    slug: "appreciation",
    namePt: "09. Reconhecimento",
    cluster: "cultura",
    icon: Star,
    pain: "Esforço invisível e falta de feedback genuíno alimentam desengajamento silencioso.",
    action: "Protocolo SAGE (reconhecimento específico, apropriado, genuíno e equitativo).",
    outcome: "Clima positivo e fidelização dos melhores talentos.",
  },
  {
    slug: "learning",
    namePt: "10. Aprendizagem",
    cluster: "autonomia",
    icon: BookOpen,
    pain: "Treinamentos genéricos desconectados da rotina viram custo sem mudança real.",
    action: "Aprendizagem contínua integrada ao trabalho real com autonomia para aplicar.",
    outcome: "Equipes adaptáveis e prontas para novas tecnologias.",
  },
  {
    slug: "achievement",
    namePt: "11. Realização",
    cluster: "autonomia",
    icon: Target,
    pain: "Metas confusas ou puramente competitivas sabotam a cooperação entre áreas.",
    action: "Objetivos claros, cooperativos e acompanhamento visível de progresso diário.",
    outcome: "Alta performance colaborativa com clareza de resultados.",
  },
  {
    slug: "compensation",
    namePt: "12. Remuneração & Justiça",
    cluster: "autonomia",
    icon: Coins,
    pain: "Percepção de injustiça interna e falta de clareza em critérios minam a confiança.",
    action: "Critérios transparentes de reconhecimento, justiça processual e benefícios coerentes.",
    outcome: "Credibilidade institucional e redução de rotatividade.",
  },
];

const NR1_CAPABILITIES = [
  {
    icon: Lock,
    title: "Escuta Anônima COPSOQ II (k ≥ 5)",
    description:
      "Links e QR Codes sem login com proteção estatística automática em grupos menores que 5 pessoas — privacidade auditável sob LGPD.",
  },
  {
    icon: ClipboardCheck,
    title: "Gestão Completa GRO/PGR em 15 Módulos",
    description:
      "Setores & GHE, Trabalho Real (AEP/AET), Matriz de Riscos 5×5, Controles, Plano de Ação 5W2H e Dossiês PGR prontos para auditoria.",
  },
  {
    icon: Sparkles,
    title: "Playbook Científico + Sra. EstratégIA",
    description:
      "Recomendações práticas ligadas diretamente aos riscos da sua empresa, trilhas gamificadas para líderes e consultora IA dedicada.",
  },
];

const REGULATORY_PILLARS = [
  "NR-1 · Portaria MTE nº 1.419/2024",
  "Lei nº 14.831/2024 (Empresa Promotora)",
  "NR-28 · Fiscalização & Evidências",
  "ISO 45003 · Riscos Psicossociais",
];

export default function Nr1CorporateShowcase() {
  const [activeCluster, setActiveCluster] = useState<PlaybookDriverPreview["cluster"]>("lideranca");
  const [selectedDriverSlug, setSelectedDriverSlug] = useState<string>("management");

  const clusterDrivers = TWELVE_DRIVERS.filter((d) => d.cluster === activeCluster);
  const selectedDriver =
    TWELVE_DRIVERS.find((d) => d.slug === selectedDriverSlug) ?? clusterDrivers[0];
  const SelectedIcon = selectedDriver.icon;

  const handleClusterSelect = (cluster: PlaybookDriverPreview["cluster"]) => {
    setActiveCluster(cluster);
    const firstInCluster = TWELVE_DRIVERS.find((d) => d.cluster === cluster);
    if (firstInCluster) {
      setSelectedDriverSlug(firstInCluster.slug);
    }
  };

  return (
    <article
      id="nr1-corporativo"
      aria-labelledby="nr1-showcase-heading"
      className="rounded-2xl overflow-hidden bg-[#0B1E26] text-white border border-[#1E3A46] shadow-[0_20px_50px_rgba(8,22,30,0.22)]"
    >
      {/* Top Panoramic Editorial Hero Banner */}
      <div className="relative min-h-[300px] sm:min-h-[340px] flex items-end lg:items-center overflow-hidden">
        <img
          src={nr1HomeShowcaseImg}
          alt="Comitê executivo brasileiro de RH e SST analisando indicadores de bem-estar organizacional e adequação NR-1 em escritório contemporâneo"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-[76%_30%] sm:object-[72%_28%]"
        />
        {/* High-contrast multi-stop slate/petrol scrim guaranteeing >= 8:1 legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(9,25,33,0.98) 0%, rgba(11,30,38,0.94) 46%, rgba(11,30,38,0.80) 62%, rgba(11,30,38,0.28) 78%, rgba(11,30,38,0.12) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B1E26] via-[#0B1E26]/45 to-transparent lg:hidden"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full p-6 sm:p-8 lg:p-10">
          <div className="max-w-2xl space-y-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="text-[#FACC15] font-semibold inline-flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                NR-1 para Empresas · Saúde Mental &amp; Conformidade Legal
              </span>
            </div>

            <h3
              id="nr1-showcase-heading"
              className="font-editorial text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold text-white leading-[1.14] [text-wrap:balance]"
            >
              NR-1 da Felicidade — Transforme a obrigação legal da NR-1 em bem-estar e resultados.
            </h3>

            <p className="text-sm sm:text-base text-slate-200/95 leading-relaxed max-w-xl">
              Feito para RH, SST, CIPA e lideranças estruturarem a gestão de riscos psicossociais
              com rigor científico, privacidade real e trilha auditável para o PGR — indo muito além
              de cumprir tabela: reduzindo afastamentos, turnover e desgaste emocional.
            </p>

            {/* Quiet typographic regulatory markers — zero pill clutter */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 font-mono text-[11px] text-slate-300">
              {REGULATORY_PILLARS.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span className="text-slate-600" aria-hidden="true">
                      /
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Middle Plain-Language Playbook Explainer + Compact Interactive 12-Drivers Explorer */}
      <div className="p-6 sm:p-8 lg:p-10 bg-[#0A1A21] border-t border-white/10 space-y-7">
        {/* What is the Playbook + 12 Drivers Interactive Explorer */}
        <div
          className="rounded-2xl bg-[#0F252F]/90 border border-[#234857] p-5 sm:p-6 space-y-5"
          data-testid="home-nr1-playbook-explorer"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#5EEAD4]">
                O que é o Playbook de Bem-Estar no Trabalho?
              </p>
              <h4 className="font-editorial text-xl sm:text-2xl font-semibold text-white leading-snug">
                Milhares de estudos científicos internacionais traduzidos em 12 Drivers práticos de
                ação.
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Em vez de teoria solta, o <strong className="text-white">Playbook</strong> é um guia
                prático inspirado na síntese internacional do{" "}
                <strong className="text-white">Work Wellbeing Playbook</strong> (World Wellbeing
                Movement &amp; Wellbeing Research Centre da Universidade de Oxford, referência
                baseada em milhares de evidências sobre felicidade no trabalho). Ele organiza o que
                realmente funciona em <strong className="text-[#FACC15]">12 Drivers acionáveis</strong>{" "}
                para melhorar liderança, carga, clima e produtividade.
              </p>
            </div>

            <Link
              to="/playbook-nr1/drivers"
              className="text-xs font-semibold text-[#FACC15] hover:text-[#FDE047] inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
            >
              Explorar os 12 Drivers completos
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* 4 Thematic Cluster Tabs — Crisp 2x2 grid on mobile, inline row on sm+ */}
          <div
            className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
            role="tablist"
            aria-label="Agrupamentos dos 12 Drivers do Playbook"
          >
            {DRIVER_CLUSTERS.map((cluster) => {
              const active = activeCluster === cluster.id;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleClusterSelect(cluster.id)}
                  className={`min-h-[42px] px-3 sm:px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer text-center ${
                    active
                      ? "bg-[#EAB308] text-[#0B1920] shadow-sm"
                      : "bg-white/[0.06] text-slate-200 hover:bg-white/[0.12] border border-white/10"
                  }`}
                >
                  {cluster.label}
                </button>
              );
            })}
          </div>

          {/* Compact Split: 3 Drivers of Active Cluster (Left) + Instant Pain-to-Outcome Spotlight (Right) */}
          <div className="grid lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-2">
              {clusterDrivers.map((driver) => {
                const Icon = driver.icon;
                const isSelected = selectedDriver.slug === driver.slug;
                return (
                  <button
                    key={driver.slug}
                    type="button"
                    onClick={() => setSelectedDriverSlug(driver.slug)}
                    aria-pressed={isSelected}
                    className={`w-full min-h-[48px] text-left rounded-xl px-3.5 py-2.5 border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? "bg-[#143745] border-[#5EEAD4]/60 text-white shadow-sm"
                        : "bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected
                            ? "bg-[#5EEAD4]/20 text-[#5EEAD4]"
                            : "bg-white/[0.06] text-slate-400"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-xs sm:text-[13px] font-semibold truncate">
                        {driver.namePt}
                      </span>
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                        isSelected ? "text-[#5EEAD4] translate-x-0.5" : "text-slate-500"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Driver Spotlight Card */}
            <div className="lg:col-span-7 rounded-xl bg-[#091820] border border-white/12 p-4 sm:p-5 flex flex-col justify-between gap-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#EAB308]/15 border border-[#EAB308]/35 text-[#FACC15] flex items-center justify-center shrink-0">
                    <SelectedIcon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#5EEAD4] truncate">
                      Driver em foco · Playbook NR-1
                    </p>
                    <h5 className="font-ui text-sm sm:text-base font-bold text-white leading-tight truncate">
                      {selectedDriver.namePt}
                    </h5>
                  </div>
                </div>
                <span className="hidden sm:inline font-mono text-[10px] text-slate-400 tabular-nums shrink-0">
                  12 Drivers Core
                </span>
              </div>

              <div className="grid sm:grid-cols-3 gap-3 pt-1">
                <div className="rounded-lg bg-rose-500/[0.08] border border-rose-400/20 p-3 space-y-1">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-300">
                    Dor comum
                  </p>
                  <p className="text-xs text-slate-200 leading-relaxed">{selectedDriver.pain}</p>
                </div>
                <div className="rounded-lg bg-sky-500/[0.08] border border-sky-400/20 p-3 space-y-1">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                    Ação do Playbook
                  </p>
                  <p className="text-xs text-slate-200 leading-relaxed">{selectedDriver.action}</p>
                </div>
                <div className="rounded-lg bg-emerald-500/[0.08] border border-emerald-400/20 p-3 space-y-1">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    Resultado prático
                  </p>
                  <p className="text-xs text-slate-200 leading-relaxed">{selectedDriver.outcome}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Operational Capabilities */}
        <div className="grid md:grid-cols-3 gap-5">
          {NR1_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="rounded-xl bg-white/[0.04] border border-white/10 p-5 space-y-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#0F766E]/25 border border-[#2DD4BF]/30 text-[#5EEAD4] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h4 className="font-ui text-sm font-semibold text-white leading-snug">
                    {cap.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{cap.description}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom Conversion Action Strip */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pt-2 border-t border-white/10">
          <div className="space-y-1 max-w-2xl">
            <p className="text-xs text-slate-200 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
              <span>
                Contrate o NR-1 da Felicidade de forma independente para sua empresa ou combine na
                Suite 360º com até 25% de economia.
              </span>
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Referência científica independente ao Work Wellbeing Playbook (sem afiliação ou endosso
              institucional). Apoio à gestão de riscos psicossociais; não substitui revisão técnica
              por profissional habilitado em SST.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              to="/playbook-nr1"
              className="min-h-[48px] px-6 rounded-xl bg-[#EAB308] hover:bg-[#CA8A04] text-[#0B1920] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              Explorar NR-1 da Felicidade
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/playbook-nr1/demo"
              className="min-h-[48px] px-5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#5EEAD4]" aria-hidden="true" />
              Testar Painel Demo (Piloto)
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
