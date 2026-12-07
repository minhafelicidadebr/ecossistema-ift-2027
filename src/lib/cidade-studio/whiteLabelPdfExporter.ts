/**
 * Gerador de PDF Oficial White-Label (A4 · 3 Páginas)
 * Injeta automaticamente a logomarca (upload ou brasão), a paleta cromática
 * extraída da Prefeitura ou Empresa NR-1 e o Diagnóstico Territorial Local.
 */

import jsPDF from "jspdf";
import type { TenantMode, WhiteLabelPalette } from "./brandChameleonEngine";

export interface LocalDiagnosticPayload {
  locationLabel: string;
  mode: TenantMode;
  executiveSummary: string;
  schoolUrgencyBrief: string;
  workplaceAbsenteeismNote: string;
  permaPriorityPillars: Array<{
    pillar: string;
    whyItMattersLocally: string;
    firstAction: string;
  }>;
  recommendedModules: Array<{
    moduleKey: string;
    title: string;
    trackLabel: string;
    reason: string;
    targetAudience: string;
  }>;
  campaignChannels: Array<{
    channel: string;
    tactic: string;
  }>;
  indicatorsToCollectPhase1: string[];
  groundingSources: Array<{
    title: string;
    uri: string;
  }>;
  generatedAtIso: string;
}

export interface BrandedPdfOptions {
  mode: TenantMode;
  orgName: string;
  city: string;
  state: string;
  tagline: string;
  palette: WhiteLabelPalette;
  logoDataUrl: string | null;
  diagnostic: LocalDiagnosticPayload | null;
}

async function rasterizeLogoToPngDataUrl(dataUrl: string): Promise<string | null> {
  if (!dataUrl || typeof window === "undefined") return null;
  if (dataUrl.startsWith("data:image/png") || dataUrl.startsWith("data:image/jpeg")) {
    return dataUrl;
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 180;
        canvas.height = 180;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.clearRect(0, 0, 180, 180);
        const scale = Math.min(180 / img.width, 180 / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        ctx.drawImage(img, (180 - w) / 2, (180 - h) / 2, w, h);
        resolve(canvas.toDataURL("image/png"));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}

function cleanPdfText(input: string): string {
  return (input || "")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, "-")
    .replace(/\u2022/g, "-")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function downloadWhiteLabelOfficialPdf(options: BrandedPdfOptions): Promise<void> {
  const { mode, orgName, city, state, tagline, palette, logoDataUrl, diagnostic } = options;

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const W = 210;
  const H = 297;
  const paper: [number, number, number] = [251, 250, 247];
  const inkDark: [number, number, number] = [11, 18, 32];
  const muted: [number, number, number] = [92, 106, 125];
  const border: [number, number, number] = [222, 226, 232];
  const white: [number, number, number] = [255, 255, 255];

  const rasterLogo = logoDataUrl ? await rasterizeLogoToPngDataUrl(logoDataUrl) : null;
  const safeOrg = cleanPdfText(orgName || "Instituicao Parceira");
  const safePlace = cleanPdfText(city ? `${city}${state ? ` / ${state}` : ""}` : "Territorio Parceiro");
  const docTitleLabel =
    mode === "prefeitura"
      ? "Dossie Oficial · Cidade Feliz (90 Dias)"
      : "Dossie Corporativo · NR-1 / PGR Psicossocial";

  const paintChrome = (pageNum: number, totalPages: number) => {
    doc.setFillColor(...paper);
    doc.rect(0, 0, W, H, "F");

    // Top custom tricolor band extracted from the uploaded brand logo
    doc.setFillColor(...palette.primaryRgb);
    doc.rect(0, 0, W * 0.56, 4.5, "F");
    doc.setFillColor(...palette.secondaryRgb);
    doc.rect(W * 0.56, 0, W * 0.26, 4.5, "F");
    doc.setFillColor(...palette.accentRgb);
    doc.rect(W * 0.82, 0, W * 0.18, 4.5, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...palette.primaryRgb);
    doc.text(`${safeOrg.toUpperCase()} · ECOSSISTEMA MINHA FELICIDADE`, 16, 14);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...muted);
    doc.text(docTitleLabel, W - 16, 14, { align: "right" });

    doc.setDrawColor(...border);
    doc.setLineWidth(0.3);
    doc.line(16, 17, W - 16, 17);

    // Running Footer
    doc.setDrawColor(...border);
    doc.line(16, H - 16, W - 16, H - 16);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(...muted);
    doc.text(
      `Identidade White-Label (${palette.primary} / ${palette.secondary}) · Base PAA v4.0 · LGPD Art. 14 · Apoio 24h: CVV 188`,
      16,
      H - 10.5,
    );
    doc.text(`Pagina ${pageNum} de ${totalPages}`, W - 16, H - 10.5, { align: "right" });
  };

  const sectionHeading = (y: number, num: string, title: string): number => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...inkDark);
    doc.text(`${num}. ${cleanPdfText(title)}`, 16, y);
    doc.setDrawColor(...palette.primaryRgb);
    doc.setLineWidth(0.7);
    doc.line(16, y + 2.2, 56, y + 2.2);
    return y + 9;
  };

  // =========================================================================
  // PAGINA 1 — CAPA EXECUTIVA WHITE-LABEL & DIAGNOSTICO TERRITORIAL
  // =========================================================================
  paintChrome(1, 3);

  // Hero Cover Block with Brand Primary + Dark Overlay
  doc.setFillColor(...inkDark);
  doc.roundedRect(16, 23, W - 32, 54, 3.5, 3.5, "F");

  // Brand top stripe inside hero
  doc.setFillColor(...palette.primaryRgb);
  doc.rect(16, 23, W - 32, 2.2, "F");

  const textLeftX = rasterLogo ? 46 : 23;
  if (rasterLogo) {
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(22, 32, 19, 19, 3, 3, "F");
    try {
      doc.addImage(rasterLogo, "PNG", 23.2, 33.2, 16.6, 16.6);
    } catch {
      // Ignore image decode issues gracefully
    }
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...palette.accentRgb);
  doc.text(
    mode === "prefeitura"
      ? `PORTAL MUNICIPAL WHITE-LABEL · ${safePlace.toUpperCase()}`
      : `PROGRAMA CORPORATIVO NR-1 / PGR · ${safePlace.toUpperCase()}`,
    textLeftX,
    34,
  );

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(...white);
  const heroTitleLines = doc.splitTextToSize(safeOrg, W - textLeftX - 22);
  doc.text(heroTitleLines.slice(0, 2), textLeftX, 44);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.8);
  doc.setTextColor(216, 226, 236);
  const subLines = doc.splitTextToSize(
    cleanPdfText(
      tagline ||
        "Ciencia da Felicidade, Neuroaprendizagem e Prevencao em Saude Mental com identidade institucional propria.",
    ),
    W - textLeftX - 22,
  );
  doc.text(subLines.slice(0, 2), textLeftX, 58);

  // Palette Specimen Bar
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(186, 200, 214);
  doc.text(
    `Paleta Extraida Automaticamente (WCAG ${palette.wcagLevel} ${palette.contrastRatioPrimary}:1): Primaria ${palette.primary} | Secundaria ${palette.secondary} | Acento ${palette.accent}`,
    22,
    72,
  );

  let y = 89;
  y = sectionHeading(
    y,
    "01",
    diagnostic
      ? `Diagnostico Territorial Local — ${diagnostic.locationLabel}`
      : `Panorama Estrategico — ${safePlace}`,
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.8);
  doc.setTextColor(45, 58, 76);
  const summaryBody = cleanPdfText(
    diagnostic?.executiveSummary ??
      `Este documento consolida a implantacao do Ecossistema Minha Felicidade para ${safeOrg} (${safePlace}), unindo Ciencia do Bem-Estar para Escolas e Jovens, Formacao em Ciencia da Felicidade (7 Eixos), Estudio Educador IA e Programa Corporativo NR-1/PGR.`,
  );
  const summaryLines = doc.splitTextToSize(summaryBody, W - 32);
  doc.text(summaryLines.slice(0, 6), 16, y);
  y += Math.min(summaryLines.length, 6) * 4.9 + 6;

  // Two side-by-side insight boxes
  const boxW = (W - 38) / 2;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(...border);
  doc.roundedRect(16, y, boxW, 44, 2.5, 2.5, "FD");
  doc.roundedRect(16 + boxW + 6, y, boxW, 44, 2.5, 2.5, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.2);
  doc.setTextColor(...palette.primaryRgb);
  doc.text("Urgencia nas Escolas & Docentes", 20, y + 7.5);
  doc.text("Afastamentos & Risco Psicossocial (NR-1)", 20 + boxW + 6, y + 7.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.6);
  doc.setTextColor(58, 72, 92);
  const schoolText = doc.splitTextToSize(
    cleanPdfText(
      diagnostic?.schoolUrgencyBrief ??
        "Globalmente, 1 em cada 7 adolescentes convive com transtornos de saude mental (OMS/UNICEF). Programas socioemocionais estruturados elevam o desempenho escolar em +11 pontos percentis (CASEL).",
    ),
    boxW - 8,
  );
  doc.text(schoolText.slice(0, 6), 20, y + 14);

  const workText = doc.splitTextToSize(
    cleanPdfText(
      diagnostic?.workplaceAbsenteeismNote ??
        "Em 2024 o Brasil superou 472 mil afastamentos trabalhistas por transtornos mentais (MPS/INSS). A NR-1 atualizada torna estrategica a gestao preventiva de riscos psicossociais no PGR.",
    ),
    boxW - 8,
  );
  doc.text(workText.slice(0, 6), 20 + boxW + 6, y + 14);

  y += 53;
  y = sectionHeading(y, "02", "Pilares PERMA+V Prioritarios para Intervencao");

  const pillars = diagnostic?.permaPriorityPillars?.slice(0, 3) ?? [
    {
      pillar: "P — Emocoes Positivas & Regulacao",
      whyItMattersLocally: "Reduz picos de ansiedade escolar e estresse ocupacional com micro-praticas de 3 minutos.",
      firstAction: "Ativar Modulo 01 (Mentiras Sobre Ser Feliz) e Respiracao 4-4-6 nas escolas e empresas.",
    },
    {
      pillar: "R — Relacionamentos & Clima Comunitario",
      whyItMattersLocally: "Acolhimento docente, pertencimento juvenil e seguranca psicologica nas equipes NR-1.",
      firstAction: "Rodar pesquisa PERMA+V anonima (Fase 1) e criar circulos semanais de escuta ativa.",
    },
    {
      pillar: "E / M — Engajamento & Proposito",
      whyItMattersLocally: "Transforma conhecimento cientifico em habito duradouro com gamificacao e premios locais.",
      firstAction: "Liberar Provinha da Alegria com certificados co-assinados pela gestao local e parceiros.",
    },
  ];

  for (const item of pillars) {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...border);
    doc.roundedRect(16, y, W - 32, 22, 2.2, 2.2, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...palette.primaryRgb);
    doc.text(cleanPdfText(item.pillar), 20, y + 6.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.6);
    doc.setTextColor(55, 68, 86);
    const lines = doc.splitTextToSize(
      cleanPdfText(`${item.whyItMattersLocally} Acao imediata: ${item.firstAction}`),
      W - 40,
    );
    doc.text(lines.slice(0, 2), 20, y + 12.2);
    y += 25;
  }

  // =========================================================================
  // PAGINA 2 — MATRIZ DE MODULOS RECOMENDADOS & CAMPANHA DE DIVULGACAO
  // =========================================================================
  doc.addPage();
  paintChrome(2, 3);

  let y2 = 28;
  y2 = sectionHeading(y2, "03", "Matriz de Intervencao Direcionada nos Apps (40 Modulos Reais)");

  const mods = diagnostic?.recommendedModules?.slice(0, 6) ?? [
    {
      moduleKey: "bem-estar:mentiras",
      title: "As Grandes Mentiras Sobre Ser Feliz",
      trackLabel: "Ciencia do Bem-Estar (Jovens)",
      reason: "Quebra o miswanting e comparacao em redes sociais logo na semana 1.",
      targetAudience: "Estudantes e Adolescentes",
    },
    {
      moduleKey: "bem-estar:rewirements",
      title: "O Que Realmente Funciona (Rewirements)",
      trackLabel: "Ciencia do Bem-Estar (Jovens)",
      reason: "Instala habitos cientificos de sono, gratidao e conexao presencial.",
      targetAudience: "Escolas e Familias",
    },
    {
      moduleKey: "eixo-4:m1",
      title: "Educacao Positiva & Neuroaprendizagem",
      trackLabel: "Formacao 7 Eixos",
      reason: "Capacita professores com aulas de 50 min e Estudio Educador IA.",
      targetAudience: "Professores e Diretores",
    },
    {
      moduleKey: "eixo-6:m1",
      title: "Bem-Estar no Trabalho & Prevencao de Burnout",
      trackLabel: "Formacao 7 Eixos + NR-1",
      reason: "Alinha liderancas publicas e privadas aos fatores psicossociais da NR-1.",
      targetAudience: "Servidores e Empresas",
    },
  ];

  for (const mod of mods) {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...border);
    doc.roundedRect(16, y2, W - 32, 23, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...inkDark);
    doc.text(cleanPdfText(mod.title), 20, y2 + 6.8);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.setTextColor(...palette.primaryRgb);
    doc.text(cleanPdfText(`${mod.trackLabel} · Publico: ${mod.targetAudience}`), 20, y2 + 12.2);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(62, 74, 92);
    const rLines = doc.splitTextToSize(cleanPdfText(mod.reason), W - 40);
    doc.text(rLines.slice(0, 2), 20, y2 + 17.5);
    y2 += 26;
  }

  y2 += 4;
  y2 = sectionHeading(y2, "04", "Plano de Divulgacao & Engajamento de Baixo Custo");

  const channels = diagnostic?.campaignChannels?.slice(0, 4) ?? [
    {
      channel: "TV dos Onibus & Terminais",
      tactic: "Vinhetas de 15s com QR Code para a Pesquisa PERMA Municipal e cursos gratuitos com premios.",
    },
    {
      channel: "Rede Escolar & Reuniao de Pais",
      tactic: "Diretores usam o Estudio Educador IA para apresentar em 15 slides o programa as familias.",
    },
    {
      channel: "Empresas Locais (NR-1 Gratuita)",
      tactic: "RHs ativam o PGR Psicossocial com marca propria e estendem os cursos gratuitos aos filhos dos funcionarios.",
    },
    {
      channel: "TV Publica & Redes Parceiras",
      tactic: "Apoio de instituicoes culturais e voluntarios para palestras, desafios mensais e premiacoes.",
    },
  ];

  for (const ch of channels) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(...palette.secondaryRgb);
    doc.text(`- ${cleanPdfText(ch.channel)}:`, 18, y2);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(52, 65, 84);
    const tLines = doc.splitTextToSize(cleanPdfText(ch.tactic), W - 40);
    doc.text(tLines.slice(0, 2), 22, y2 + 4.8);
    y2 += 14;
  }

  // =========================================================================
  // PAGINA 3 — CRONOGRAMA 90 DIAS, COLETA PERMA FASE 1 & CERTIFICADO MODELO
  // =========================================================================
  doc.addPage();
  paintChrome(3, 3);

  let y3 = 28;
  y3 = sectionHeading(y3, "05", "Indicadores Locais a Coletar na Fase 1 (Pesquisa PERMA Anonimizada)");

  const toCollect = diagnostic?.indicatorsToCollectPhase1?.slice(0, 5) ?? [
    "Indice PERMA+V basal dos cidadaos e servidores (escala 0–100, 100% anonimizado).",
    "Mapa de calor de estresse escolar e sobrecarga docente por regiao/escola (LGPD Art. 14).",
    "Taxa de adesao semanal as micro-praticas (rewirements) e conclusao da Provinha da Alegria.",
    "Nivel de prontidao NR-1 / PGR psicossocial nas empresas parceiras da cidade.",
  ];

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.2);
  doc.setTextColor(48, 60, 78);
  for (const ind of toCollect) {
    const l = doc.splitTextToSize(`- ${cleanPdfText(ind)}`, W - 36);
    doc.text(l, 18, y3);
    y3 += l.length * 4.8 + 2.5;
  }

  y3 += 5;
  y3 = sectionHeading(y3, "06", "Modelo de Certificado Oficial White-Label (Preview com sua Marca)");

  // Mini Certificate Specimen Card
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(...palette.primaryRgb);
  doc.setLineWidth(1.1);
  doc.roundedRect(18, y3, W - 36, 74, 3, 3, "FD");

  doc.setFillColor(...palette.primaryRgb);
  doc.rect(18, y3, W - 36, 12, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...white);
  doc.text(`CERTIFICADO DE CONCLUSAO · ${safeOrg.toUpperCase()}`, W / 2, y3 + 7.8, {
    align: "center",
  });

  if (rasterLogo) {
    try {
      doc.addImage(rasterLogo, "PNG", 24, y3 + 17, 16, 16);
    } catch {
      // ignore
    }
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13.5);
  doc.setTextColor(...inkDark);
  doc.text("Cidadao / Estudante / Colaborador Participante", W / 2, y3 + 31, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.2);
  doc.setTextColor(64, 76, 94);
  const certBody = doc.splitTextToSize(
    `Concluiu com exito a trilha baseada em evidencias de Ciencia da Felicidade & Bem-Estar, promovida por ${safeOrg} em parceria com o Instituto Felicidade para Todos.`,
    W - 58,
  );
  doc.text(certBody, W / 2, y3 + 40, { align: "center" });

  doc.setDrawColor(...border);
  doc.setLineWidth(0.35);
  doc.line(34, y3 + 60, 86, y3 + 60);
  doc.line(124, y3 + 60, 176, y3 + 60);
  doc.setFontSize(7.8);
  doc.setTextColor(...muted);
  doc.text(safeOrg, 60, y3 + 65, { align: "center" });
  doc.text("Instituto Felicidade para Todos", 150, y3 + 65, { align: "center" });

  y3 += 84;
  if (diagnostic?.groundingSources && diagnostic.groundingSources.length > 0) {
    y3 = sectionHeading(y3, "07", "Fontes Publicas Consultadas (Google Search Grounding)");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.setTextColor(60, 74, 92);
    for (const src of diagnostic.groundingSources.slice(0, 5)) {
      const line = doc.splitTextToSize(
        `- ${cleanPdfText(src.title)} (${cleanPdfText(src.uri)})`,
        W - 36,
      );
      doc.text(line.slice(0, 2), 18, y3);
      y3 += Math.min(line.length, 2) * 4.2 + 2;
    }
  }

  const slug = safeOrg
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  doc.save(`${mode === "prefeitura" ? "cidade-feliz" : "nr1-pgr"}-${slug || "white-label"}.pdf`);
}
