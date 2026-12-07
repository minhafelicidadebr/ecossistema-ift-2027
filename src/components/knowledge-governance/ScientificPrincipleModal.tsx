/**
 * Botão discreto "i" + Janela Instrucional Gráfica de Princípios Científicos
 *
 * Projetado com estética editorial e visualização gráfica limpa (SVG nativo sob medida),
 * permitindo que gestores e pesquisadores terceirizados verifiquem exatamente qual princípio
 * científico fundamenta cada bloco da página sem poluir a tela principal.
 */

import { useState } from "react";
import { BookOpen, ChevronDown, Info, X } from "lucide-react";
import {
  getReferencesByCodes,
  type ScientificReferenceRecord,
} from "@/lib/knowledge/scientificBibliographyRegistry";
import {
  SCIENTIFIC_PRINCIPLES,
  type ScientificPrincipleId,
} from "./scientificPrinciplesData";

interface InfoTriggerButtonProps {
  readonly principleId: ScientificPrincipleId;
  readonly onOpen: (id: ScientificPrincipleId) => void;
  readonly label?: string;
}

export function InfoTriggerButton({
  principleId,
  onOpen,
  label = "Ver princípio científico",
}: InfoTriggerButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(principleId)}
      title={label}
      aria-label={label}
      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-600 transition-colors duration-150 hover:border-stone-900 hover:bg-stone-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
    >
      <Info className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}

function PrincipleGraphicDiagram({ type }: { type: ScientificPrincipleId }) {
  if (type === "scale_4_tiers") {
    return (
      <svg
        viewBox="0 0 640 164"
        className="h-auto w-full"
        role="img"
        aria-label="Diagrama de harmonização de 6 instrumentos para 4 faixas canônicas"
      >
        <rect x="0" y="0" width="640" height="164" rx="12" fill="#F8F7F4" />
        {/* Coluna 1: 6 Instrumentos */}
        {[
          { y: 18, label: "PERMA+V (4–20)" },
          { y: 42, label: "FIB-T (0–4)" },
          { y: 66, label: "FIB Cidades (1–5)" },
          { y: 90, label: "COPSOQ II (1–5)" },
          { y: 114, label: "VIA 24 Forças (0–4)" },
          { y: 138, label: "NR-1 GRO (5×5)" },
        ].map((row) => (
          <g key={row.label}>
            <rect x="16" y={row.y - 10} width="144" height="19" rx="4" fill="#FFFFFF" stroke="#D6D3D1" />
            <text x="24" y={row.y + 3} fontSize="10" fill="#44403C" fontFamily="Plus Jakarta Sans, sans-serif">
              {row.label}
            </text>
            <line x1="160" y1={row.y} x2="210" y2="82" stroke="#D6D3D1" strokeWidth="1" />
          </g>
        ))}

        {/* Coluna 2: Motor Normalizador */}
        <rect x="210" y="42" width="154" height="80" rx="10" fill="#1C1917" />
        <text x="287" y="68" textAnchor="middle" fontSize="10" fill="#FDE68A" fontFamily="JetBrains Mono, monospace">
          NORMALIZADOR
        </text>
        <text x="287" y="87" textAnchor="middle" fontSize="12" fontWeight="600" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, sans-serif">
          Régua 0–100
        </text>
        <text x="287" y="106" textAnchor="middle" fontSize="9.5" fill="#D6D3D1" fontFamily="Plus Jakarta Sans, sans-serif">
          Polaridade + Cortes Nativos
        </text>

        <line x1="364" y1="82" x2="404" y2="82" stroke="#1C1917" strokeWidth="1.5" />

        {/* Coluna 3: 4 Faixas */}
        {[
          { y: 20, label: "Fraco · 0–39", color: "#B91C1C", bg: "#FEF2F2" },
          { y: 54, label: "Médio · 40–64", color: "#B45309", bg: "#FFFBEB" },
          { y: 88, label: "Bom · 65–84", color: "#047857", bg: "#ECFDF5" },
          { y: 122, label: "Muito Bom · 85–100", color: "#1D4ED8", bg: "#EFF6FF" },
        ].map((tier) => (
          <g key={tier.label}>
            <rect x="404" y={tier.y} width="218" height="26" rx="6" fill={tier.bg} stroke={tier.color} strokeOpacity="0.35" />
            <circle cx="420" cy={tier.y + 13} r="4" fill={tier.color} />
            <text x="432" y={tier.y + 17} fontSize="11" fontWeight="600" fill="#1C1917" fontFamily="Plus Jakarta Sans, sans-serif">
              {tier.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (type === "polarity_inversion") {
    return (
      <svg
        viewBox="0 0 640 156"
        className="h-auto w-full"
        role="img"
        aria-label="Diagrama comparando escalas protetivas diretas e escalas de risco invertidas"
      >
        <rect x="0" y="0" width="640" height="156" rx="12" fill="#F8F7F4" />
        {/* Bloco Direto */}
        <rect x="20" y="20" width="286" height="116" rx="10" fill="#FFFFFF" stroke="#E7E5E4" />
        <text x="36" y="42" fontSize="11" fontWeight="700" fill="#047857" fontFamily="Plus Jakarta Sans, sans-serif">
          Fator Protetivo (Leitura Direta)
        </text>
        <text x="36" y="59" fontSize="10" fill="#57534E" fontFamily="Plus Jakarta Sans, sans-serif">
          Ex.: Apoio Social, Autonomia, PERMA+V, FIB-T
        </text>
        <rect x="36" y="76" width="254" height="12" rx="6" fill="#E7E5E4" />
        <rect x="36" y="76" width="84" height="12" rx="6" fill="#DC2626" opacity="0.75" />
        <rect x="120" y="76" width="85" height="12" fill="#D97706" opacity="0.75" />
        <rect x="205" y="76" width="85" height="12" rx="6" fill="#059669" opacity="0.85" />
        <text x="36" y="106" fontSize="10" fill="#57534E" fontFamily="JetBrains Mono, monospace">
          1,00 (Risco)
        </text>
        <text x="163" y="106" textAnchor="middle" fontSize="10" fill="#57534E" fontFamily="JetBrains Mono, monospace">
          2,33 · 3,66
        </text>
        <text x="290" y="106" textAnchor="end" fontSize="10" fill="#047857" fontFamily="JetBrains Mono, monospace">
          5,00 (Forte)
        </text>
        <text x="36" y="124" fontSize="9.5" fill="#78716C" fontFamily="Plus Jakarta Sans, sans-serif">
          Quanto maior a nota, maior a proteção (0 → 100).
        </text>

        {/* Bloco Invertido */}
        <rect x="334" y="20" width="286" height="116" rx="10" fill="#FFFFFF" stroke="#E7E5E4" />
        <text x="350" y="42" fontSize="11" fontWeight="700" fill="#B91C1C" fontFamily="Plus Jakarta Sans, sans-serif">
          Fator de Risco (Polaridade Invertida)
        </text>
        <text x="350" y="59" fontSize="10" fill="#57534E" fontFamily="Plus Jakarta Sans, sans-serif">
          Ex.: Burnout, Estresse, Sobrecarga, NR-1 5×5
        </text>
        <rect x="350" y="76" width="254" height="12" rx="6" fill="#E7E5E4" />
        <rect x="350" y="76" width="84" height="12" rx="6" fill="#059669" opacity="0.85" />
        <rect x="434" y="76" width="85" height="12" fill="#D97706" opacity="0.75" />
        <rect x="519" y="76" width="85" height="12" rx="6" fill="#DC2626" opacity="0.8" />
        <text x="350" y="106" fontSize="10" fill="#047857" fontFamily="JetBrains Mono, monospace">
          1,00 (Seguro)
        </text>
        <text x="477" y="106" textAnchor="middle" fontSize="10" fill="#57534E" fontFamily="JetBrains Mono, monospace">
          2,33 · 3,66
        </text>
        <text x="604" y="106" textAnchor="end" fontSize="10" fill="#B91C1C" fontFamily="JetBrains Mono, monospace">
          5,00 (Crítico)
        </text>
        <text x="350" y="124" fontSize="9.5" fill="#78716C" fontFamily="Plus Jakarta Sans, sans-serif">
          Nota alta reduz o índice protetivo 0–100 (Faixa Fraco).
        </text>
      </svg>
    );
  }

  if (type === "privacy_k_anonymity") {
    return (
      <svg
        viewBox="0 0 640 148"
        className="h-auto w-full"
        role="img"
        aria-label="Diagrama da proteção de privacidade k maior ou igual a 5"
      >
        <rect x="0" y="0" width="640" height="148" rx="12" fill="#F8F7F4" />
        {/* Grupo >= 5 */}
        <rect x="20" y="22" width="276" height="104" rx="10" fill="#FFFFFF" stroke="#A7F3D0" />
        <text x="36" y="44" fontSize="11" fontWeight="700" fill="#047857" fontFamily="Plus Jakarta Sans, sans-serif">
          Grupo Seguro (n = 12 ≥ 5)
        </text>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <circle key={i} cx={44 + i * 24} cy="72" r="7" fill="#10B981" opacity="0.8" />
        ))}
        <text x="36" y="106" fontSize="10" fill="#44403C" fontFamily="Plus Jakarta Sans, sans-serif">
          Exibe média coletiva e plano de ação setorial.
        </text>

        {/* Grupo < 5 */}
        <rect x="322" y="22" width="298" height="104" rx="10" fill="#FFFFFF" stroke="#FCD34D" />
        <text x="338" y="44" fontSize="11" fontWeight="700" fill="#B45309" fontFamily="Plus Jakarta Sans, sans-serif">
          Grupo Pequeno (n = 3 &lt; 5) · Bloqueado
        </text>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={346 + i * 26} cy="72" r="7" fill="#D97706" opacity="0.7" />
        ))}
        <rect x="430" y="58" width="174" height="28" rx="6" fill="#FFFBEB" stroke="#F59E0B" strokeDasharray="3 3" />
        <text x="517" y="76" textAnchor="middle" fontSize="10" fontWeight="600" fill="#92400E" fontFamily="JetBrains Mono, monospace">
          SIGILO ATIVO · OCULTO
        </text>
        <text x="338" y="106" fontSize="10" fill="#44403C" fontFamily="Plus Jakarta Sans, sans-serif">
          Somado apenas ao total geral para proteger identidades.
        </text>
      </svg>
    );
  }

  if (type === "federated_saas") {
    return (
      <svg
        viewBox="0 0 640 156"
        className="h-auto w-full"
        role="img"
        aria-label="Arquitetura federada de aprendizagem entre 3 aplicativos SaaS autônomos"
      >
        <rect x="0" y="0" width="640" height="156" rx="12" fill="#F8F7F4" />
        <rect x="18" y="34" width="146" height="88" rx="10" fill="#FFFFFF" stroke="#D6D3D1" />
        <text x="91" y="60" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1C1917" fontFamily="Plus Jakarta Sans, sans-serif">
          Atividades Comuns
        </text>
        <text x="91" y="80" textAnchor="middle" fontSize="9.5" fill="#57534E" fontFamily="Plus Jakarta Sans, sans-serif">
          PERMA Lab · Artigos
        </text>
        <text x="91" y="96" textAnchor="middle" fontSize="9.5" fill="#57534E" fontFamily="Plus Jakarta Sans, sans-serif">
          TED Talks · Pesquisas
        </text>

        <line x1="164" y1="78" x2="210" y2="78" stroke="#1C1917" strokeWidth="1.5" />

        <rect x="210" y="38" width="150" height="80" rx="10" fill="#1C1917" />
        <text x="285" y="64" textAnchor="middle" fontSize="10" fill="#FDE68A" fontFamily="JetBrains Mono, monospace">
          EVENTO ÚNICO
        </text>
        <text x="285" y="83" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, sans-serif">
          Ledger Federado
        </text>
        <text x="285" y="101" textAnchor="middle" fontSize="9.5" fill="#D6D3D1" fontFamily="Plus Jakarta Sans, sans-serif">
          Sem duplicação · Sem conflito
        </text>

        {[
          { y: 20, app: "APP-01 · Jovens & Escolas", rule: "XP juvenil + LGPD Art. 14", accent: "#0F766E" },
          { y: 62, app: "APP-02 · Formação 7 Eixos", rule: "Horas complementares", accent: "#C2410C" },
          { y: 104, app: "APP-03 · NR-1 Corporativo", rule: "Adesão PGR anônima", accent: "#1D4ED8" },
        ].map((row) => (
          <g key={row.app}>
            <line x1="360" y1="78" x2="404" y2={row.y + 16} stroke="#A8A29E" strokeWidth="1.2" />
            <rect x="404" y={row.y} width="218" height="32" rx="7" fill="#FFFFFF" stroke="#D6D3D1" />
            <circle cx="418" cy={row.y + 16} r="4" fill={row.accent} />
            <text x="429" y={row.y + 14} fontSize="10" fontWeight="700" fill="#1C1917" fontFamily="Plus Jakarta Sans, sans-serif">
              {row.app}
            </text>
            <text x="429" y={row.y + 26} fontSize="9" fill="#57534E" fontFamily="Plus Jakarta Sans, sans-serif">
              {row.rule}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (type === "nr1_hierarchy") {
    return (
      <svg
        viewBox="0 0 640 162"
        className="h-auto w-full"
        role="img"
        aria-label="Hierarquia de prevenção de riscos ocupacionais NR-1 MTE 2026"
      >
        <rect x="0" y="0" width="640" height="162" rx="12" fill="#F8F7F4" />
        {[
          { w: 540, x: 50, y: 14, fill: "#1C1917", text: "#FFFFFF", label: "1º Evitar ou Eliminar a Fonte de Perigo (Maior eficácia)" },
          { w: 460, x: 90, y: 44, fill: "#9A3412", text: "#FFFFFF", label: "2º Medidas de Proteção Coletiva e Redesenho de Carga" },
          { w: 380, x: 130, y: 74, fill: "#B45309", text: "#FFFFFF", label: "3º Organização do Trabalho (NR-17 AEP/AET + CIPA)" },
          { w: 300, x: 170, y: 104, fill: "#0F766E", text: "#FFFFFF", label: "4º Capacitação de Lideranças e Equipes (DRIVER)" },
          { w: 220, x: 210, y: 134, fill: "#E7E5E4", text: "#1C1917", label: "5º Micro-práticas Individuais (Apoio)" },
        ].map((step) => (
          <g key={step.label}>
            <rect x={step.x} y={step.y} width={step.w} height="22" rx="5" fill={step.fill} />
            <text
              x="320"
              y={step.y + 15}
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill={step.text}
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {step.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  // scenario_prediction
  return (
    <svg
      viewBox="0 0 640 154"
      className="h-auto w-full"
      role="img"
      aria-label="Comparativo entre trajetória sem intervenção e cenário com plano recomendado em 12 semanas"
    >
      <rect x="0" y="0" width="640" height="154" rx="12" fill="#F8F7F4" />
      <line x1="48" y1="122" x2="600" y2="122" stroke="#D6D3D1" strokeWidth="1" />
      <line x1="48" y1="26" x2="48" y2="122" stroke="#D6D3D1" strokeWidth="1" />
      {/* Linha inércia */}
      <path d="M 48 86 Q 280 94 590 104" fill="none" stroke="#A8A29E" strokeWidth="2.2" strokeDasharray="5 4" />
      {/* Linha plano */}
      <path d="M 48 86 Q 260 56 590 36" fill="none" stroke="#0F766E" strokeWidth="3" />
      <circle cx="48" cy="86" r="4.5" fill="#1C1917" />
      <circle cx="590" cy="36" r="5" fill="#0F766E" />
      <circle cx="590" cy="104" r="4.5" fill="#A8A29E" />
      <text x="582" y="28" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#0F766E" fontFamily="Plus Jakarta Sans, sans-serif">
        Cenário com Plano em 4 Camadas (Sem 12)
      </text>
      <text x="582" y="117" textAnchor="end" fontSize="10" fill="#78716C" fontFamily="Plus Jakarta Sans, sans-serif">
        Tendência sem intervenção (Inércia)
      </text>
      <text x="54" y="138" fontSize="9.5" fill="#78716C" fontFamily="JetBrains Mono, monospace">
        Semana 0 · Diagnóstico Inicial
      </text>
      <text x="590" y="138" textAnchor="end" fontSize="9.5" fill="#78716C" fontFamily="JetBrains Mono, monospace">
        Semana 12 · Nova Medição Real
      </text>
    </svg>
  );
}

interface ScientificPrincipleModalProps {
  readonly principleId: ScientificPrincipleId | null;
  readonly onClose: () => void;
}

export function ScientificPrincipleModal({
  principleId,
  onClose,
}: ScientificPrincipleModalProps) {
  const [showTechnicalNote, setShowTechnicalNote] = useState(false);

  if (!principleId) return null;
  const spec = SCIENTIFIC_PRINCIPLES[principleId];
  const refs: ScientificReferenceRecord[] = getReferencesByCodes(spec.evidenceCodes);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="principle-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-stone-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho Editorial */}
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-5">
          <div>
            <p className="text-xs font-medium tracking-wide text-amber-800">
              {spec.kickerPtBr}
            </p>
            <h2
              id="principle-modal-title"
              className="mt-1.5 font-['Fraunces',serif] text-2xl font-semibold leading-snug text-stone-900"
            >
              {spec.titlePtBr}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela explicativa"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-stone-200 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Narrativa acessível */}
        <p className="mt-5 text-[15px] leading-relaxed text-stone-700">
          {spec.leadSummaryPtBr}
        </p>

        {/* Visualização Gráfica Instrucional */}
        <div className="mt-6 overflow-hidden rounded-xl border border-stone-200 bg-[#F8F7F4] p-2">
          <PrincipleGraphicDiagram type={spec.diagramType} />
        </div>

        {/* 3 Passos Estruturados */}
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {spec.pillars.map((pillar) => (
            <div key={pillar.stepLabel} className="border-t border-stone-200 pt-3">
              <span className="font-mono text-xs font-semibold tabular-nums text-amber-800">
                {pillar.stepLabel}
              </span>
              <h3 className="mt-1 text-sm font-semibold text-stone-900">
                {pillar.headingPtBr}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                {pillar.bodyPtBr}
              </p>
            </div>
          ))}
        </div>

        {/* Regra Operacional Exata */}
        <div className="mt-6 rounded-xl border border-stone-200 bg-stone-50 p-4">
          <p className="text-xs font-semibold text-stone-800">
            {spec.operationalRuleTitle}
          </p>
          <p className="mt-1.5 font-mono text-xs tabular-nums text-stone-900">
            {spec.operationalRuleFormula}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-stone-600">
            {spec.operationalRuleNote}
          </p>
        </div>

        {/* Referências Científicas Verificadas */}
        <div className="mt-6 border-t border-stone-200 pt-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-stone-800">
            <BookOpen className="h-3.5 w-3.5 text-amber-800" aria-hidden="true" />
            <span>Fontes científicas que sustentam este princípio</span>
          </div>
          <ul className="mt-3 space-y-2.5">
            {refs.map((ref) => (
              <li key={ref.id} className="text-xs leading-relaxed text-stone-700">
                <span className="font-mono font-semibold text-stone-900">{ref.code}</span>
                <span className="mx-1.5 text-stone-400">·</span>
                <span className="font-medium text-stone-900">
                  {ref.authors} ({ref.year})
                </span>
                <span className="text-stone-600"> — {ref.title}. </span>
                <span className="text-stone-500">{ref.venue}.</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Nota técnica opcional (mantém a interface principal limpa de jargão) */}
        <div className="mt-5 border-t border-stone-200 pt-4">
          <button
            type="button"
            onClick={() => setShowTechnicalNote((prev) => !prev)}
            className="flex w-full items-center justify-between text-left text-xs font-medium text-stone-500 transition-colors hover:text-stone-900"
          >
            <span>Nota técnica metodológica para comitês de pesquisa</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${showTechnicalNote ? "rotate-180" : ""}`}
            />
          </button>
          {showTechnicalNote && (
            <p className="mt-2.5 text-xs leading-relaxed text-stone-600">
              {spec.technicalFootnotePtBr}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
