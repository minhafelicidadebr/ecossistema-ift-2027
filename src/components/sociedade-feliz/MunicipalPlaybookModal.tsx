import { useEffect, useState } from "react";
import {
  Building2,
  CheckCircle2,
  Download,
  Landmark,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  downloadCorporatePlaybookPdf,
  downloadMunicipalPlaybookPdf,
} from "@/lib/sociedade-feliz/municipalPlaybookPdf";

interface MunicipalPlaybookModalProps {
  open: boolean;
  initialCity?: string;
  initialTab?: "municipio" | "empresa";
  onClose: () => void;
}

const MUNICIPAL_PHASES = [
  {
    phase: "01. Dias 1–15",
    title: "Pacto Cívico & Governança LGPD",
    detail:
      "Alinhamento entre Saúde, Educação e Comunicação; termo de anonimização do Observatório PERMA+V e proteção de menores (LGPD Art. 14).",
  },
  {
    phase: "02. Dias 16–35",
    title: "Divulgação Gratuita de Alto Fluxo",
    detail:
      "QR Code nas TVs dos ônibus, TV pública, rádios locais, salas de espera de UBS e bilhetes digitais das escolas municipais.",
  },
  {
    phase: "03. Dias 36–65",
    title: "Ativação de Empresas (NR-1) & Redes",
    detail:
      "Convite a associações comerciais (ACIs/CDL), RHs via Hub NR-1 gratuito e redes culturais/solidárias (ex.: Nova Acrópole, Rede Amigos do Bem).",
  },
  {
    phase: "04. Dias 66–90",
    title: "Leitura do Observatório & Premiação",
    detail:
      "Entrega do 1º painel agregado PERMA+V por dimensão + 1º sorteio municipal de experiências culturais financiadas por parceiros locais.",
  },
] as const;

const CHANNEL_MATRIX = [
  {
    channel: "TV dos Ônibus e Terminais",
    format: "Vinheta de 15s com QR Code: 'Faça seu check-in PERMA+V em 60s e acesse cursos gratuitos'",
    impact: "Alcance diário contínuo no deslocamento urbano",
  },
  {
    channel: "TV Pública e Rádios Comunitárias",
    format: "Pautas educativas sobre prevenção em saúde mental + serviço de utilidade pública",
    impact: "Alta confiança familiar e legitimidade institucional",
  },
  {
    channel: "Escolas Públicas e Privadas",
    format: "Trilha Ciência do Bem-Estar (Yale) com legendas/audioguia em PT-BR + Provinha da Alegria",
    impact: "Proteção direta a jovens contra ansiedade e comparação social",
  },
  {
    channel: "Empresas Locais via NR-1 Gratuito",
    format: "RH entra pelo diagnóstico NR-1 guiado por IA e multiplica o acesso para equipes e famílias",
    impact: "Efeito cascata orgânico empresa -> colaborador -> lar",
  },
  {
    channel: "Redes Parceiras (Terceiro Setor)",
    format: "Mobilização com Nova Acrópole, Rede Amigos do Bem, SESC, ONGs e associações de bairro",
    impact: "Capilaridade comunitária com custo zero de mídia",
  },
] as const;

const CORPORATE_STEPS = [
  {
    step: "01. Entrada Sem Custo",
    title: "Diagnóstico NR-1 Guiado por IA",
    detail:
      "A empresa inicia gratuitamente a estruturação preventiva de riscos psicossociais (Portaria MTE nº 1.419/2024) sem barreiras financeiras.",
  },
  {
    step: "02. Cultura Interna",
    title: "Acesso Gratuito aos 7 Eixos",
    detail:
      "Colaboradores respondem o PERMA+V Express (60s) e praticam pílulas de 5 a 10 min/dia com suporte da mentora AlegrIA.",
  },
  {
    step: "03. Extensão Familiar",
    title: "Trilha de Yale para Filhos e Famílias",
    detail:
      "Pais e mães levam gratuitamente a Ciência do Bem-Estar para os filhos adolescentes — elevando engajamento e pertencimento.",
  },
  {
    step: "04. Apoio & Visibilidade Ética",
    title: "Patrocínio de Sorteios e Marketplace",
    detail:
      "Empresas e marcas de bem-estar podem patrocinar experiências (cinema, teatro, livros) e ganhar visibilidade qualificada sem interferir na ciência.",
  },
] as const;

export default function MunicipalPlaybookModal({
  open,
  initialCity = "",
  initialTab = "municipio",
  onClose,
}: MunicipalPlaybookModalProps) {
  const [activeTab, setActiveTab] = useState<"municipio" | "empresa">(initialTab);
  const [cityInput, setCityInput] = useState(initialCity);
  const [downloadedMessage, setDownloadedMessage] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, open]);

  useEffect(() => {
    if (initialCity) setCityInput(initialCity);
  }, [initialCity]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadMunicipalPdf = () => {
    downloadMunicipalPlaybookPdf(cityInput);
    setDownloadedMessage("Manual do Gestor Público (PDF · 3 páginas) baixado com sucesso.");
    window.setTimeout(() => setDownloadedMessage(null), 4500);
  };

  const handleDownloadCorporatePdf = () => {
    downloadCorporatePlaybookPdf();
    setDownloadedMessage("Guia Corporativo NR-1 & Multiplicação (PDF) baixado com sucesso.");
    window.setTimeout(() => setDownloadedMessage(null), 4500);
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-slate-950/70 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="municipal-playbook-title"
      data-testid="municipal-playbook-modal"
    >
      <div
        className="w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FDFBF7] dark:bg-[#0D1424] border border-[#DFD7C8] dark:border-slate-700 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent */}
        <div
          className="h-1 w-full bg-gradient-to-r from-[#0F766E] via-[#D96B16] to-[#F59E0B] shrink-0"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="px-5 sm:px-7 py-4 bg-white dark:bg-[#111A2E] border-b border-[#E7E0D3] dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
              Design Instrucional Gráfico · Plano Pronto para Apresentação Institucional
            </p>
            <h3
              id="municipal-playbook-title"
              className="font-editorial text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white leading-tight"
            >
              Plano de Implementação em Municípios e Empresas
            </h3>
          </div>

          <button
            type="button"
            data-testid="playbook-modal-close-btn"
            onClick={onClose}
            aria-label="Fechar plano de implementação"
            className="min-h-[36px] px-3 rounded-xl bg-[#0F172A] hover:bg-rose-600 text-white dark:bg-white dark:text-[#0F172A] dark:hover:bg-rose-500 dark:hover:text-white inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            <span>Fechar</span>
          </button>
        </div>

        {/* Tab Bar + PDF Download Bar */}
        <div className="px-5 sm:px-7 py-3 bg-[#FAF8F3] dark:bg-[#0A101D] border-b border-[#E7E0D3] dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div
            role="tablist"
            aria-label="Escolha o manual de implementação"
            className="inline-flex items-center p-1 rounded-xl bg-white dark:bg-[#131C30] border border-[#E2DACB] dark:border-slate-700"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "municipio"}
              onClick={() => setActiveTab("municipio")}
              className={`min-h-[34px] px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === "municipio"
                  ? "bg-[#0F766E] text-white"
                  : "text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white"
              }`}
            >
              <Landmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Gestor Público (Municípios)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "empresa"}
              onClick={() => setActiveTab("empresa")}
              className={`min-h-[34px] px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === "empresa"
                  ? "bg-[#D96B16] text-white"
                  : "text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white"
              }`}
            >
              <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Empresas (NR-1 & Multiplicação)</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeTab === "municipio" && (
              <input
                type="text"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder="Personalizar capa com sua cidade..."
                aria-label="Nome do município para personalizar o PDF"
                className="min-h-[36px] w-52 px-3 rounded-lg bg-white dark:bg-[#131C30] border border-[#D8D0C0] dark:border-slate-700 text-xs text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            )}
            <button
              type="button"
              data-testid="download-playbook-pdf-btn"
              onClick={
                activeTab === "municipio"
                  ? handleDownloadMunicipalPdf
                  : handleDownloadCorporatePdf
              }
              className="min-h-[36px] px-4 rounded-lg bg-[#08151E] hover:bg-[#0F766E] dark:bg-[#2DD4BF] dark:text-[#08151E] dark:hover:opacity-90 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {activeTab === "municipio"
                  ? "Baixar Manual Municipal (PDF)"
                  : "Baixar Guia NR-1 (PDF)"}
              </span>
            </button>
          </div>
        </div>

        {/* Feedback Toast inside Modal */}
        {downloadedMessage && (
          <div
            role="status"
            className="px-5 sm:px-7 py-2.5 bg-emerald-50 dark:bg-emerald-950/40 border-b border-emerald-200 dark:border-emerald-900 text-xs font-semibold text-emerald-900 dark:text-emerald-200 flex items-center gap-2 shrink-0"
          >
            <CheckCircle2 className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>{downloadedMessage}</span>
          </div>
        )}

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-8">
          {activeTab === "municipio" ? (
            <>
              {/* Infographic 1: 90-Day Timeline */}
              <section className="space-y-4">
                <div className="space-y-1">
                  <h4 className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white">
                    01. Infográfico de Implantação em 90 Dias
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Sequência desenhada para prefeituras e secretarias ativarem o projeto com agilidade, respaldo científico e custo zero para o cidadão.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {MUNICIPAL_PHASES.map((item) => (
                    <div
                      key={item.phase}
                      className="p-4 rounded-xl bg-white dark:bg-[#111A2E] border border-[#E2DACB] dark:border-slate-800 space-y-2"
                    >
                      <p className="font-mono text-xs font-bold text-[#D96B16] dark:text-[#F59E0B] tabular-nums">
                        {item.phase}
                      </p>
                      <h5 className="text-sm font-bold text-[#0F172A] dark:text-white leading-snug">
                        {item.title}
                      </h5>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Infographic 2: Smart Public Diffusion Matrix */}
              <section className="space-y-4">
                <div className="space-y-1">
                  <h4 className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white">
                    02. Matriz de Divulgação Inteligente na Cidade
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Como transformar a urgência da saúde mental em alcance massivo usando canais já existentes no município.
                  </p>
                </div>

                <div className="rounded-xl border border-[#E2DACB] dark:border-slate-800 overflow-hidden bg-white dark:bg-[#111A2E]">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-[#FAF8F3] dark:bg-[#0A101D] border-b border-[#E2DACB] dark:border-slate-800">
                          <th scope="col" className="px-4 py-3 font-semibold text-[#0F172A] dark:text-white">
                            Canal Municipal
                          </th>
                          <th scope="col" className="px-4 py-3 font-semibold text-[#0F172A] dark:text-white">
                            Peça e Dinâmica de Entrada
                          </th>
                          <th scope="col" className="px-4 py-3 font-semibold text-[#0F172A] dark:text-white">
                            Força Estratégica
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ECE5D8] dark:divide-slate-800">
                        {CHANNEL_MATRIX.map((row) => (
                          <tr key={row.channel}>
                            <td className="px-4 py-3 font-semibold text-[#0F172A] dark:text-white align-top whitespace-nowrap">
                              {row.channel}
                            </td>
                            <td className="px-4 py-3 text-slate-600 dark:text-slate-300 align-top leading-relaxed">
                              {row.format}
                            </td>
                            <td className="px-4 py-3 font-medium text-[#0F766E] dark:text-[#2DD4BF] align-top">
                              {row.impact}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* Governance Summary */}
              <section className="p-5 rounded-xl bg-[#F3F8F7] dark:bg-[#0E1E24] border border-[#C6E2DE] dark:border-teal-900/60 space-y-2">
                <h4 className="text-sm font-bold text-[#0F172A] dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Garantia Ética, LGPD e Independência Científica</span>
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  O município recebe relatórios estatísticos estritamente anonimizados do Observatório PERMA+V para orientar políticas de saúde preventiva, escolas e cultura. Patrocinadores locais financiam prêmios culturais e a operação gratuita sem qualquer interferência no conteúdo científico validado pelo Instituto Felicidade para Todos.
                </p>
              </section>
            </>
          ) : (
            <section className="space-y-6">
              <div className="space-y-1">
                <h4 className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white">
                  Como a Empresa entra pela NR-1 Gratuita e multiplica bem-estar
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  A atualização da NR-1 (Portaria MTE nº 1.419/2024) abre uma ponte prática entre conformidade legal, saúde emocional das equipes e impacto positivo nas famílias dos colaboradores.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {CORPORATE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="p-5 rounded-xl bg-white dark:bg-[#111A2E] border border-[#E2DACB] dark:border-slate-800 space-y-2"
                  >
                    <p className="font-mono text-xs font-bold text-[#D96B16] dark:text-[#F59E0B]">
                      {item.step}
                    </p>
                    <h5 className="text-base font-bold text-[#0F172A] dark:text-white">
                      {item.title}
                    </h5>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
