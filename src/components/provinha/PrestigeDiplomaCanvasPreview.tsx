import { useId } from "react";
import { formatGradePtBr, type ProvinhaTrack } from "@/lib/provinha-da-alegria/provinhaEngine";
import { formatLiveDiplomaName } from "@/lib/provinha-da-alegria/provinhaAlegria2Engine";

export interface PrestigeDiplomaCanvasPreviewProps {
  studentName: string;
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
  partnerName?: string;
  partnerCategory?: string;
  partnerMonogram?: string;
  /** Compact mode preserves identical proportional vector framing with softer outer radius */
  compact?: boolean;
}

function formatDatePtBr(iso: string): string {
  try {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

function wrapTextLines(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current) {
    const consumedWords = lines.join(" ").split(/\s+/).filter(Boolean).length;
    const remaining = words.slice(consumedWords).join(" ");
    const finalLine = remaining.length > maxCharsPerLine + 4
      ? `${remaining.slice(0, maxCharsPerLine + 1).trim()}…`
      : remaining;
    lines.push(finalLine);
  }
  return lines.slice(0, maxLines);
}

/**
 * Preview Vetorial 100% Proporcional (viewBox 1000x707) do Diplominha de Prestígio.
 * Garante 0% de corte ou sobreposição de texto em qualquer largura (mobile, card lateral ou modal)
 * e espelha fielmente a arte A4 Paisagem 300 DPI em Pergaminho Guilloché + Prisma Solar.
 */
export function PrestigeDiplomaCanvasPreview({
  studentName,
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
  partnerName,
  partnerCategory,
  partnerMonogram = "IFT",
  compact = false,
}: PrestigeDiplomaCanvasPreviewProps) {
  const uid = useId().replace(/:/g, "");
  const { displayText, isPlaceholder } = formatLiveDiplomaName(studentName);
  const hasPartner =
    Boolean(partnerName?.trim()) &&
    partnerName?.trim() !== "Instituto Felicidade para Todos";

  const moduleDisplay = axisNumber ? `Módulo Formativo 0${axisNumber} · ${moduleTitle}` : moduleTitle;
  const themeLines = wrapTextLines(`Tema: ${moduleDisplay}`, 56, 2);

  // Ajuste dinâmico de fonte para nomes longos sem nunca tocar a moldura
  const nameFontSize =
    displayText.length > 34 ? 34 : displayText.length > 26 ? 40 : displayText.length > 18 ? 48 : 54;

  const disclosureLine1 =
    track === "bem-estar"
      ? "Reconhecimento educacional independente do Instituto Felicidade para Todos, inspirado na ciência aberta do bem-estar"
      : "Reconhecimento educacional de participação do Instituto Felicidade para Todos · Programa Provinha da Alegria";
  const disclosureLine2 =
    track === "bem-estar"
      ? "sem vínculo institucional oficial com a Yale University · Privacidade LGPD Art. 14 · Parceiros da Educação."
      : "Educação Positiva baseada em evidências · Privacidade LGPD Art. 14 · Parceiros da Educação.";

  const orgDisplay = hasPartner ? partnerName ?? "Instituto Felicidade para Todos" : "Instituto Felicidade para Todos";
  const orgSafe = orgDisplay.length > 30 ? `${orgDisplay.slice(0, 28)}…` : orgDisplay;

  return (
    <div
      data-testid="prestige-diploma-preview"
      className={`relative w-full aspect-[1.414/1] overflow-hidden select-none border border-[#D8BE7B]/85 ${
        compact
          ? "rounded-xl shadow-[0_18px_42px_-16px_rgba(92,67,18,0.28)]"
          : "rounded-2xl shadow-[0_24px_60px_-18px_rgba(92,67,18,0.3),0_8px_22px_-8px_rgba(16,24,40,0.16)]"
      }`}
      style={{
        background:
          "radial-gradient(ellipse 74% 66% at 50% 42%, #FFFDF8 0%, #FAF3E3 64%, #F0E4CB 100%)",
      }}
    >
      {/* Elemento invisível acessível para leitura de tela & testes de nome ao vivo */}
      <span data-testid="live-diploma-recipient-name" className="sr-only">
        {displayText}
      </span>
      {hasPartner && (
        <span data-testid="live-diploma-partner-line" className="sr-only">
          Oferecimento especial: {partnerName} · {partnerCategory ?? "Parceiro da Educação"}
        </span>
      )}

      <svg
        viewBox="0 0 1000 707"
        className="block w-full h-full"
        role="img"
        aria-label={`Diplominha de participação educativa conferido a ${displayText} — Tema: ${moduleDisplay}`}
      >
        <defs>
          <radialGradient id={`${uid}-paper`} cx="50%" cy="42%" r="68%">
            <stop offset="0%" stopColor="#FFFDF8" />
            <stop offset="58%" stopColor="#FAF3E4" />
            <stop offset="100%" stopColor="#EFE3C9" />
          </radialGradient>

          <pattern
            id={`${uid}-cottonLinen`}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 3 H12 M0 9 H12" stroke="#C7B284" strokeOpacity="0.065" strokeWidth="0.6" />
            <path d="M3 0 V12 M9 0 V12" stroke="#B69E6B" strokeOpacity="0.05" strokeWidth="0.6" />
          </pattern>

          <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B88928" />
            <stop offset="28%" stopColor="#ECCB6E" />
            <stop offset="52%" stopColor="#A6761B" />
            <stop offset="78%" stopColor="#F2D785" />
            <stop offset="100%" stopColor="#946816" />
          </linearGradient>

          <linearGradient id={`${uid}-titleGold`} x1="0%" y1="0%" x2="100%" y2="18%">
            <stop offset="0%" stopColor="#8E6212" />
            <stop offset="24%" stopColor="#E6BE58" />
            <stop offset="46%" stopColor="#B4821D" />
            <stop offset="68%" stopColor="#F5DA82" />
            <stop offset="86%" stopColor="#C4922B" />
            <stop offset="100%" stopColor="#865B10" />
          </linearGradient>

          <linearGradient id={`${uid}-solar`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00C2CB" stopOpacity="0" />
            <stop offset="15%" stopColor="#00C2CB" />
            <stop offset="36%" stopColor="#4EAD2B" />
            <stop offset="56%" stopColor="#FFBD0C" />
            <stop offset="76%" stopColor="#FEA917" />
            <stop offset="90%" stopColor="#D71765" />
            <stop offset="100%" stopColor="#D71765" stopOpacity="0" />
          </linearGradient>

          {/* 3D Bright-Gold 24K Medallion Gradients */}
          <linearGradient id={`${uid}-sealRim3d`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF6C4" />
            <stop offset="22%" stopColor="#F6CF5D" />
            <stop offset="50%" stopColor="#C9921A" />
            <stop offset="76%" stopColor="#FFE898" />
            <stop offset="100%" stopColor="#8C5D0A" />
          </linearGradient>

          <radialGradient id={`${uid}-sealDome`} cx="36%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#FFFBE0" />
            <stop offset="26%" stopColor="#FFE173" />
            <stop offset="62%" stopColor="#DDA526" />
            <stop offset="88%" stopColor="#B47B12" />
            <stop offset="100%" stopColor="#8A5908" />
          </radialGradient>

          <radialGradient id={`${uid}-sealInner`} cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#FFFDF0" />
            <stop offset="32%" stopColor="#FCE080" />
            <stop offset="72%" stopColor="#D89E22" />
            <stop offset="100%" stopColor="#9E6A0E" />
          </radialGradient>

          <linearGradient id={`${uid}-sealRibbon`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#127A82" />
            <stop offset="55%" stopColor="#0B535A" />
            <stop offset="100%" stopColor="#073A40" />
          </linearGradient>

          <linearGradient id={`${uid}-sealGloss`} x1="0%" y1="0%" x2="85%" y2="85%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
            <stop offset="45%" stopColor="#FFF8D2" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <filter id={`${uid}-sealShadow`} x="-25%" y="-25%" width="150%" height="160%">
            <feDropShadow dx="0" dy="4.5" stdDeviation="4" floodColor="#5C3D08" floodOpacity="0.34" />
          </filter>

          <filter id={`${uid}-titleEmboss`} x="-10%" y="-20%" width="120%" height="150%">
            <feDropShadow dx="0" dy="1.4" stdDeviation="0.9" floodColor="#5A3D0B" floodOpacity="0.22" />
          </filter>

          {/* Curved circular text paths for 3D EMPRESA AMIGA DA EDUCAÇÃO seal */}
          <path id={`${uid}-sealArcTop`} d="M 27,48 A 33,33 0 0,1 93,48" fill="none" />
          <path id={`${uid}-sealArcBottom`} d="M 24,52 A 36,36 0 0,0 96,52" fill="none" />

          <pattern
            id={`${uid}-guilloche`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 12 Q6 2 12 12 T24 12 M0 12 Q6 22 12 12 T24 12"
              fill="none"
              stroke="#B8903A"
              strokeOpacity="0.38"
              strokeWidth="0.95"
            />
            <path
              d="M12 0 Q2 6 12 12 T12 24 M12 0 Q22 6 12 12 T12 24"
              fill="none"
              stroke="#B8903A"
              strokeOpacity="0.30"
              strokeWidth="0.85"
            />
          </pattern>
        </defs>

        {/* Fundo Pergaminho Algodão Fabriano Luminoso + Trama Fina de Linho */}
        <rect x="0" y="0" width="1000" height="707" fill={`url(#${uid}-paper)`} />
        <rect x="0" y="0" width="1000" height="707" fill={`url(#${uid}-cottonLinen)`} />

        {/* Moldura Metálica Externa + Canal Guilloché + Moldura Interna */}
        <rect
          x="22"
          y="22"
          width="956"
          height="663"
          fill="none"
          stroke={`url(#${uid}-gold)`}
          strokeWidth="2.5"
        />
        <rect
          x="27"
          y="27"
          width="946"
          height="653"
          fill="none"
          stroke={`url(#${uid}-gold)`}
          strokeWidth="0.9"
          strokeOpacity="0.85"
        />
        <path
          d="M27 27 H973 V680 H27 Z M48 48 V659 H952 V48 Z"
          fill={`url(#${uid}-guilloche)`}
          fillRule="evenodd"
        />
        <rect
          x="48"
          y="48"
          width="904"
          height="611"
          fill="none"
          stroke={`url(#${uid}-gold)`}
          strokeWidth="2"
        />
        <rect
          x="56"
          y="56"
          width="888"
          height="595"
          fill="none"
          stroke="#C29B44"
          strokeOpacity="0.55"
          strokeWidth="0.9"
        />

        {/* Filamentos Assinatura Prisma Solar */}
        <line
          x1="160"
          y1="56"
          x2="840"
          y2="56"
          stroke={`url(#${uid}-solar)`}
          strokeWidth="2.1"
        />
        <line
          x1="210"
          y1="651"
          x2="790"
          y2="651"
          stroke={`url(#${uid}-solar)`}
          strokeWidth="1.6"
        />

        {/* 4 Rosetas Ornamentais de Canto */}
        <g stroke="#B8903A" fill="none" strokeWidth="1.2">
          <path d="M56 80 A24 24 0 0 0 80 56" />
          <path d="M56 72 A16 16 0 0 0 72 56" strokeOpacity="0.7" />
          <circle cx="64" cy="64" r="2.2" fill="#C9A34E" />

          <path d="M920 56 A24 24 0 0 0 944 80" />
          <path d="M928 56 A16 16 0 0 0 944 72" strokeOpacity="0.7" />
          <circle cx="936" cy="64" r="2.2" fill="#C9A34E" />

          <path d="M944 627 A24 24 0 0 0 920 651" />
          <path d="M944 635 A16 16 0 0 0 928 651" strokeOpacity="0.7" />
          <circle cx="936" cy="643" r="2.2" fill="#C9A34E" />

          <path d="M80 651 A24 24 0 0 0 56 627" />
          <path d="M72 651 A16 16 0 0 0 56 635" strokeOpacity="0.7" />
          <circle cx="64" cy="643" r="2.2" fill="#C9A34E" />
        </g>

        {/* Marca-d'Água Guilloché Central */}
        <g opacity="0.13" stroke="#B68C34" fill="none">
          <circle cx="500" cy="356" r="168" strokeWidth="1.2" />
          <circle cx="500" cy="356" r="154" strokeWidth="1.1" />
          <circle cx="500" cy="356" r="161" strokeWidth="7" strokeDasharray="4 6" />
          <circle cx="500" cy="356" r="110" strokeWidth="0.8" strokeDasharray="3 8" />
        </g>

        {/* Brasão 5 Pétalas Solar Prism + Monograma IFT */}
        <g transform="translate(500, 86)">
          <rect x="-20" y="-4" width="4.5" height="14" rx="2.2" fill="#00C2CB" transform="rotate(-24 -18 8)" />
          <rect x="-11" y="-8" width="4.5" height="17" rx="2.2" fill="#4EAD2B" transform="rotate(-12 -9 8)" />
          <rect x="-2.25" y="-11" width="4.5" height="20" rx="2.2" fill="#FFBD0C" />
          <rect x="6.5" y="-8" width="4.5" height="17" rx="2.2" fill="#FEA917" transform="rotate(12 9 8)" />
          <rect x="15.5" y="-4" width="4.5" height="14" rx="2.2" fill="#D71765" transform="rotate(24 18 8)" />
          <text
            x="0"
            y="29"
            textAnchor="middle"
            fill={`url(#${uid}-titleGold)`}
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="21"
            fontWeight="700"
            letterSpacing="4"
          >
            IFT
          </text>
        </g>

        {/* Cabeçalho Institucional + Título Monumental DIPLOMINHA */}
        <text
          x="500"
          y="138"
          textAnchor="middle"
          fill="#5B4A2D"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="12"
          fontWeight="700"
          letterSpacing="3.4"
        >
          INSTITUTO FELICIDADE PARA TODOS · ECOSSISTEMA MINHA FELICIDADE
        </text>

        <text
          x="500"
          y="194"
          textAnchor="middle"
          fill={`url(#${uid}-titleGold)`}
          filter={`url(#${uid}-titleEmboss)`}
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="54"
          fontWeight="700"
          letterSpacing="11"
        >
          DIPLOMINHA
        </text>

        <text
          x="500"
          y="224"
          textAnchor="middle"
          fill="#4A3E2A"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontSize="20"
        >
          {distinction
            ? "de participação educativa · aprovação com distinção"
            : "de participação educativa · Provinha da Alegria"}
        </text>

        {/* Divisor Dourado com Losango Central */}
        <g stroke="#C5A04C" strokeWidth="1.2">
          <line x1="350" y1="244" x2="484" y2="244" />
          <line x1="516" y1="244" x2="650" y2="244" />
          <polygon points="500,238 506,244 500,250 494,244" fill="#C5A04C" />
        </g>

        {/* Conferido com alegria a + Nome ao Vivo */}
        <text
          x="500"
          y="278"
          textAnchor="middle"
          fill="#5B4A2D"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="12"
          fontWeight="700"
          letterSpacing="3.6"
        >
          CONFERIDO COM ALEGRIA A
        </text>

        <text
          x="500"
          y="336"
          textAnchor="middle"
          fill={isPlaceholder ? "#9B8A6B" : "#1E1912"}
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize={nameFontSize}
        >
          {displayText}
        </text>

        <line x1="255" y1="352" x2="745" y2="352" stroke="#C5A04C" strokeWidth="1.4" />

        {/* Descrição da Jornada + Tema (até 2 linhas perfeitamente centralizadas) */}
        <text
          x="500"
          y="386"
          textAnchor="middle"
          fill="#3E3424"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="18.5"
        >
          Participou com aprovação da jornada {trackLabel}.
        </text>

        {themeLines.map((line, idx) => (
          <text
            key={line}
            x="500"
            y={416 + idx * 24}
            textAnchor="middle"
            fill="#1A1610"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontWeight="700"
            fontSize="20.5"
          >
            {line}
          </text>
        ))}

        {/* Linha de Mérito Tipográfica Limpa (Nota · XP · Código) */}
        <text
          x="500"
          y={themeLines.length > 1 ? 468 : 450}
          textAnchor="middle"
          fill="#0B6E75"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontWeight="700"
          fontSize="14.5"
        >
          Nota {formatGradePtBr(gradeTen)}/10 ({scorePercent}%) · +{xpEarned} XP &amp; +1 Passe ·{" "}
          {certificateCode}
        </text>

        {/* Linha de Oferecimento Parceiro da Educação */}
        {hasPartner && (
          <text
            x="500"
            y={themeLines.length > 1 ? 492 : 478}
            textAnchor="middle"
            fill="#8C5A12"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontWeight="700"
            fontSize="14.5"
          >
            Oferecimento especial: {partnerName} · {partnerCategory ?? "Parceiro da Educação"}
          </text>
        )}

        {/* Rodapé Museológico: Data à Esquerda · Selo Dourado Central · Organização à Direita */}
        <g transform="translate(215, 574)">
          <text
            x="0"
            y="-10"
            textAnchor="middle"
            fill="#241D13"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="15.5"
          >
            {formatDatePtBr(issuedAtIso)}
          </text>
          <line x1="-102" y1="0" x2="102" y2="0" stroke="#C5A04C" strokeWidth="1.2" />
          <text
            x="0"
            y="18"
            textAnchor="middle"
            fill="#6C5B3D"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="2.4"
          >
            DATA DE EMISSÃO
          </text>
        </g>

        {/* Selo 3D Dourado Brilhante: EMPRESA AMIGA DA EDUCAÇÃO com Fitas Duplas de Seda */}
        <g transform="translate(440, 496)">
          {/* Twin Teal & Gold Silk Ribbons */}
          <path
            d="M40 68 L57 68 L49 124 L38 113 L26 122 Z"
            fill={`url(#${uid}-sealRibbon)`}
            stroke="#E8C563"
            strokeWidth="1.25"
          />
          <path
            d="M63 68 L80 68 L94 122 L82 113 L71 124 Z"
            fill={`url(#${uid}-sealRibbon)`}
            stroke="#E8C563"
            strokeWidth="1.25"
          />

          {/* 3D Scalloped Bright-Gold Medallion Body */}
          <g filter={`url(#${uid}-sealShadow)`}>
            {/* Extruded lower gold coin depth */}
            <circle cx="60" cy="51.2" r="45.5" fill="#8C5D08" />
            {/* 24-point scalloped gold sunburst ring */}
            <path
              d={Array.from({ length: 48 }, (_, i) => {
                const angle = (i * Math.PI * 2) / 48;
                const r = i % 2 === 0 ? 46.5 : 42.6;
                const x = (60 + Math.cos(angle) * r).toFixed(2);
                const y = (48 + Math.sin(angle) * r).toFixed(2);
                return `${i === 0 ? "M" : "L"}${x},${y}`;
              }).join(" ") + " Z"}
              fill={`url(#${uid}-sealRim3d)`}
              stroke="#9D6C10"
              strokeWidth="0.9"
            />
            {/* Main bright-gold specular dome */}
            <circle
              cx="60"
              cy="48"
              r="40.5"
              fill={`url(#${uid}-sealDome)`}
              stroke="#FFF3B0"
              strokeWidth="1.15"
            />
            {/* Delicate beaded inner ring */}
            <circle
              cx="60"
              cy="48"
              r="37.2"
              fill="none"
              stroke="#FFF7C8"
              strokeDasharray="1.8 2.4"
              strokeWidth="1.1"
              strokeOpacity="0.92"
            />
            {/* Embossed bright-gold inner coin */}
            <circle
              cx="60"
              cy="48"
              r="24.5"
              fill={`url(#${uid}-sealInner)`}
              stroke="#9C6A0D"
              strokeWidth="1.1"
            />
            <circle
              cx="60"
              cy="48"
              r="22.4"
              fill="none"
              stroke="#FFF8CE"
              strokeWidth="0.85"
              strokeOpacity="0.85"
            />
            {/* Curved upper arc text: EMPRESA AMIGA */}
            <text
              fill="#5A3904"
              fontSize="5.9"
              fontWeight="800"
              letterSpacing="1.25"
              fontFamily="system-ui, -apple-system, sans-serif"
            >
              <textPath href={`#${uid}-sealArcTop`} startOffset="50%" textAnchor="middle">
                ★ EMPRESA AMIGA ★
              </textPath>
            </text>
            {/* Curved lower arc text: DA EDUCAÇÃO */}
            <text
              fill="#5A3904"
              fontSize="6.1"
              fontWeight="800"
              letterSpacing="1.4"
              fontFamily="system-ui, -apple-system, sans-serif"
            >
              <textPath href={`#${uid}-sealArcBottom`} startOffset="50%" textAnchor="middle">
                DA EDUCAÇÃO
              </textPath>
            </text>
            {/* Center bright-embossed monogram & seal subtitle */}
            <text
              x="60"
              y="46.5"
              textAnchor="middle"
              fill="#533302"
              fontSize="13.5"
              fontWeight="800"
              letterSpacing="0.8"
              fontFamily="Georgia, serif"
            >
              {partnerMonogram.slice(0, 4).toUpperCase()}
            </text>
            <line x1="47" y1="51.2" x2="73" y2="51.2" stroke="#8C5D0A" strokeWidth="0.7" />
            <text
              x="60"
              y="58.2"
              textAnchor="middle"
              fill="#5A3904"
              fontSize="4.9"
              fontWeight="800"
              letterSpacing="0.9"
              fontFamily="system-ui, -apple-system, sans-serif"
            >
              SELO 3D · IFT
            </text>
            {/* Specular 3D glass-gold sheen across upper-left dome */}
            <path
              d="M 27,36 A 35,35 0 0,1 86,25 C 74,40 48,46 27,36 Z"
              fill={`url(#${uid}-sealGloss)`}
            />
          </g>
        </g>

        {/* Organização / Parceiro à Direita */}
        <g transform="translate(785, 574)">
          <text
            x="0"
            y="-10"
            textAnchor="middle"
            fill="#241D13"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="15.5"
          >
            {orgSafe}
          </text>
          <line x1="-112" y1="0" x2="112" y2="0" stroke="#C5A04C" strokeWidth="1.2" />
          <text
            x="0"
            y="18"
            textAnchor="middle"
            fill="#6C5B3D"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="2.4"
          >
            {hasPartner ? "PARCEIRO · IFT" : "ORGANIZAÇÃO"}
          </text>
        </g>

        {/* Nota Institucional Limpa Dentro da Moldura Interna */}
        <text
          x="500"
          y="624"
          textAnchor="middle"
          fill="#76674C"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="9.8"
        >
          {disclosureLine1}
        </text>
        <text
          x="500"
          y="638"
          textAnchor="middle"
          fill="#76674C"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="9.8"
        >
          {disclosureLine2}
        </text>
      </svg>
    </div>
  );
}
