/**
 * Gerador Editorial em PDF (A4 Retrato · 3 Páginas)
 * 1. Manual do Gestor Público — Plano de Implementação Municipal em 90 Dias
 * 2. Guia Corporativo — NR-1 Gratuito Guiado por IA & Multiplicação para Equipes e Famílias
 *
 * Identidade visual Instituto Felicidade para Todos (#0F766E, #D96B16, #F59E0B, #08151E, #FDFBF7)
 */

import jsPDF from "jspdf";

const BRAND = {
  paper: [253, 251, 247] as [number, number, number],
  obsidian: [8, 21, 30] as [number, number, number],
  teal: [15, 118, 110] as [number, number, number],
  tealLight: [232, 245, 243] as [number, number, number],
  orange: [217, 107, 22] as [number, number, number],
  amberLight: [254, 247, 234] as [number, number, number],
  gold: [245, 158, 11] as [number, number, number],
  slate: [51, 65, 85] as [number, number, number],
  muted: [100, 116, 139] as [number, number, number],
  border: [218, 212, 200] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
};

function paintHeaderChrome(doc: jsPDF, pageNumber: number, totalPages: number, sectionLabel: string): void {
  const W = 210;
  const H = 297;

  doc.setFillColor(...BRAND.paper);
  doc.rect(0, 0, W, H, "F");

  // Top tricolor bar
  doc.setFillColor(...BRAND.teal);
  doc.rect(0, 0, W * 0.54, 4, "F");
  doc.setFillColor(...BRAND.orange);
  doc.rect(W * 0.54, 0, W * 0.28, 4, "F");
  doc.setFillColor(...BRAND.gold);
  doc.rect(W * 0.82, 0, W * 0.18, 4, "F");

  // Running header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...BRAND.teal);
  doc.text("INSTITUTO FELICIDADE PARA TODOS · MINHA FELICIDADE", 16, 14);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(...BRAND.muted);
  doc.text(sectionLabel, W - 16, 14, { align: "right" });

  doc.setDrawColor(...BRAND.border);
  doc.setLineWidth(0.3);
  doc.line(16, 17, W - 16, 17);

  // Running footer
  doc.setDrawColor(...BRAND.border);
  doc.line(16, H - 16, W - 16, H - 16);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...BRAND.muted);
  doc.text(
    "Documento orientador baseado em evidencias (OMS · MTE NR-1 · WHR · LGPD). Apoio emocional 24h: CVV 188.",
    16,
    H - 10.5,
  );
  doc.text(`Pagina ${pageNumber} de ${totalPages}`, W - 16, H - 10.5, { align: "right" });
}

function drawSectionHeading(doc: jsPDF, y: number, index: string, title: string): number {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...BRAND.obsidian);
  doc.text(`${index}. ${title}`, 16, y);
  doc.setDrawColor(...BRAND.teal);
  doc.setLineWidth(0.6);
  doc.line(16, y + 2.2, 54, y + 2.2);
  return y + 9;
}

export function downloadMunicipalPlaybookPdf(cityName?: string): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const targetCity = cityName?.trim() ? cityName.trim() : "Seu Municipio";
  const W = 210;

  // =========================================================================
  // PAGINA 1 — VISAO EXECUTIVA & DIAGNOSTICO CIVICO
  // =========================================================================
  paintHeaderChrome(doc, 1, 3, "Plano Municipal · 90 Dias");

  // Hero Cover Band
  doc.setFillColor(...BRAND.obsidian);
  doc.roundedRect(16, 23, W - 32, 50, 3, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...BRAND.gold);
  doc.text("MANUAL DO GESTOR PUBLICO · DEMOCRATIZACAO DA CIENCIA DA FELICIDADE", 23, 33);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(...BRAND.white);
  doc.text(`Cidade Mais Feliz: ${targetCity}`, 23, 45);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(218, 230, 238);
  const subtitleLines = doc.splitTextToSize(
    "Roteiro pratico de 90 dias para levar formacao gratuita em Ciencia da Felicidade e Bem-Estar para cidadaos, escolas e empresas locais, com Observatorio Municipal PERMA+V anonimizado e financiamento sustentavel por parceiros.",
    W - 46,
  );
  doc.text(subtitleLines, 23, 53);

  let y = 85;
  y = drawSectionHeading(doc, y, "01", "Por que agir agora: crise de saude mental como agenda civica");

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...BRAND.slate);
  const rationale = doc.splitTextToSize(
    "A saude mental deixou de ser pauta isolada da rede clinica e tornou-se prioridade de educacao, produtividade e gestao urbana. Segundo o World Mental Health Report da OMS (2022), 1 em cada 8 pessoas no mundo convive com algum transtorno mental. No Brasil, a atualizacao da NR-1 (Portaria MTE n. 1.419/2024) tambem tornou obrigatoria a gestao de riscos psicossociais no ambiente de trabalho. Democratizar gratuitamente a ciencia preventiva do bem-estar reduz pressao sobre a rede publica e engaja toda a sociedade.",
    W - 32,
  );
  doc.text(rationale, 16, y);
  y += rationale.length * 5.2 + 6;

  // 3 Pillars Callout Boxes (single elevation, clean hairline border)
  const pillars = [
    {
      title: "Acesso 100% Gratuito",
      body: "Cidadao realiza breve cadastro + diagnostico PERMA+V Express (60s) e desbloqueia a trilha ideal (7 Eixos ou Jovens/Yale).",
    },
    {
      title: "Observatorio do Municipio",
      body: "Dados estritamente anonimizados (LGPD) revelam prioridades reais de bem-estar da cidade sem custo de consultoria.",
    },
    {
      title: "Sustentado por Parceiros",
      body: "Empresas entram pelo guia gratuito NR-1, apoiam sorteios culturais (cinema, teatro) e financiam a escala local.",
    },
  ];

  const cardW = (W - 32 - 8) / 3;
  pillars.forEach((p, idx) => {
    const x = 16 + idx * (cardW + 4);
    doc.setFillColor(...BRAND.white);
    doc.setDrawColor(...BRAND.border);
    doc.setLineWidth(0.35);
    doc.roundedRect(x, y, cardW, 38, 2.5, 2.5, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...BRAND.teal);
    doc.text(p.title, x + 4, y + 8);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...BRAND.slate);
    const lines = doc.splitTextToSize(p.body, cardW - 8);
    doc.text(lines, x + 4, y + 14.5);
  });

  y += 48;
  y = drawSectionHeading(doc, y, "02", "Fluxo do Cidadao: do QR Code ao Diplominha e Sorteios Locais");

  const steps = [
    "Passo 1 (15s) — Descoberta via QR Code na TV dos onibus, TV publica, escola, UBS ou empresa.",
    "Passo 2 (60s) — Pesquisa rapida de intencao, tempo disponivel e PERMA+V Express (6 dimensoes).",
    "Passo 3 (Imediato) — Liberacao gratuita da trilha personalizada (Ciencia do Bem-Estar, 7 Eixos ou NR-1).",
    "Passo 4 (Engajamento) — Provinha da Alegria online com nota na hora, Diplominha em PDF e XPs.",
    "Passo 5 (Recompensa) — Participacao gratuita em sorteios de experiencias de bem-estar de parceiros locais.",
  ];

  doc.setFillColor(...BRAND.tealLight);
  doc.roundedRect(16, y, W - 32, 54, 2.5, 2.5, "F");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...BRAND.obsidian);
  steps.forEach((step, i) => {
    doc.text(step, 21, y + 9 + i * 9.5);
  });

  // =========================================================================
  // PAGINA 2 — CRONOGRAMA 90 DIAS & MATRIZ DE DIVULGACAO INTELIGENTE
  // =========================================================================
  doc.addPage();
  paintHeaderChrome(doc, 2, 3, "Execucao & Canais de Divulgacao");

  y = 28;
  y = drawSectionHeading(doc, y, "03", "Cronograma de Implementacao Municipal em 4 Fases (90 Dias)");

  const phases = [
    {
      phase: "Fase 1 · Dias 1–15",
      title: "Adesao Institucional & Governanca LGPD",
      actions:
        "Designacao de ponto focal (Saude/Educacao/Comunicacao), validacao do termo de anonimizacao (LGPD Art. 14) e definicao das metas por regiao.",
    },
    {
      phase: "Fase 2 · Dias 16–35",
      title: "Campanha de Baixo Custo nos Canais Publicos",
      actions:
        "Veiculacao de vinhetas de 15s com QR Code na TV dos onibus, TV publica, radios comunitarias, escolas municipais e salas de espera das UBS.",
    },
    {
      phase: "Fase 3 · Dias 36–65",
      title: "Ativacao de Empresas (NR-1) & Redes Parceiras",
      actions:
        "Convite a associacoes comerciais (ACIs/CDL), empresas via NR-1 gratuito e redes multiplicadoras (ex.: Nova Acropole, Rede Amigos do Bem) para engajar colaboradores e familias.",
    },
    {
      phase: "Fase 4 · Dias 66–90",
      title: "1a Leitura do Observatorio & Celebracao Civica",
      actions:
        "Entrega do relatorio agregado PERMA+V da cidade, 1o sorteio municipal de experiencias dos parceiros (cinema, teatro, parques) e plano anual.",
    },
  ];

  phases.forEach((item) => {
    doc.setFillColor(...BRAND.white);
    doc.setDrawColor(...BRAND.border);
    doc.setLineWidth(0.35);
    doc.roundedRect(16, y, W - 32, 24, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...BRAND.orange);
    doc.text(item.phase.toUpperCase(), 21, y + 7);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...BRAND.obsidian);
    doc.text(item.title, 58, y + 7);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...BRAND.slate);
    const lines = doc.splitTextToSize(item.actions, W - 42);
    doc.text(lines, 21, y + 13.5);
    y += 27.5;
  });

  y += 5;
  y = drawSectionHeading(doc, y, "04", "Matriz Inteligente de Canais de Divulgacao Gratuita");

  const channels = [
    ["TV dos Onibus e Terminais", "QR Code + chamada de 15s: 'Descubra seu indice de bem-estar em 60s'", "Alto fluxo diario"],
    ["TV Publica e Radios Locais", "Pauta jornalistica sobre saude mental preventiva e ciencia aplicada", "Credibilidade civica"],
    ["Escolas (Jovens e Familias)", "Trilha Ciencia do Bem-Estar (Yale) + Provinha com Diplominha", "Impacto geracional"],
    ["Empresas via NR-1 Gratuito", "RH ativa o guia NR-1 e compartilha cursos com equipes e familias", "Efeito multiplicador"],
    ["Redes Sociais e Voluntariado", "Aliancas com Nova Acropole, Rede Amigos do Bem, ONGs e SESC", "Capilaridade local"],
  ];

  // Table header
  doc.setFillColor(...BRAND.obsidian);
  doc.rect(16, y, W - 32, 8.5, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...BRAND.white);
  doc.text("Canal", 20, y + 5.7);
  doc.text("Mecanismo de Ativacao", 72, y + 5.7);
  doc.text("Forca Estrategica", 162, y + 5.7);
  y += 8.5;

  channels.forEach((row, idx) => {
    const rowH = 14;
    doc.setFillColor(...(idx % 2 === 0 ? BRAND.white : BRAND.amberLight));
    doc.setDrawColor(...BRAND.border);
    doc.rect(16, y, W - 32, rowH, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...BRAND.obsidian);
    doc.text(doc.splitTextToSize(row[0], 48), 20, y + 5.5);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...BRAND.slate);
    doc.text(doc.splitTextToSize(row[1], 86), 72, y + 5.5);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...BRAND.teal);
    doc.text(doc.splitTextToSize(row[2], 32), 162, y + 5.5);
    y += rowH;
  });

  // =========================================================================
  // PAGINA 3 — GOVERNANCA LGPD, PARCEIROS & INDICADORES DE SUCESSO
  // =========================================================================
  doc.addPage();
  paintHeaderChrome(doc, 3, 3, "Governanca, Sustentabilidade & KPIs");

  y = 28;
  y = drawSectionHeading(doc, y, "05", "Governanca Etica, Independencia Cientifica e LGPD");

  const govPoints = [
    "Anonimizacao rigorosa: o painel municipal exibe apenas medias agregadas por dimensao PERMA+V, faixa etaria e regiao — jamais nome, e-mail ou telefone individual.",
    "Protecao de menores (LGPD Art. 14): adolescentes acessam o conteudo educativo com salvaguardas especificas e consentimento transparente para participacao em sorteios.",
    "Independencia cientifica (Muralha Chinesa): patrocinadores e anunciantes do Marketplace nao interferem no conteudo pedagogico ou nos criterios do Protocolo Anti-Alucinacao.",
    "Carater educativo e preventivo: a plataforma nao substitui atendimento clinico ou psicologico e mantem encaminhamento visivel ao CVV 188 e a RAPS/SUS.",
  ];

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...BRAND.slate);
  govPoints.forEach((pt) => {
    const lines = doc.splitTextToSize(`•  ${pt}`, W - 34);
    doc.text(lines, 18, y);
    y += lines.length * 5 + 3.5;
  });

  y += 6;
  y = drawSectionHeading(doc, y, "06", "Indicadores Recomendados para o Comite Municipal (KPIs)");

  const kpis = [
    ["Adesao Cidada", "Total de moradores que completam o diagnostico PERMA+V Express por bairro e faixa etaria."],
    ["Conclusao Real", "Taxa de conclusao de modulos e emissao de Diplominhas na Provinha da Alegria."],
    ["Engajamento Empresarial", "Numero de empresas locais que adotam o Hub NR-1 Gratuito e multiplicam para familias."],
    ["Evolucao PERMA+V", "Variacao trimestral das 6 dimensoes de florescimento apos campanhas municipais direcionadas."],
    ["Economia de Bem-Estar", "Experiencias culturais e de saude entregues via sorteios de parceiros locais."],
  ];

  kpis.forEach((kpi) => {
    doc.setFillColor(...BRAND.white);
    doc.setDrawColor(...BRAND.border);
    doc.roundedRect(16, y, W - 32, 16, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...BRAND.teal);
    doc.text(kpi[0], 21, y + 6.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(...BRAND.slate);
    doc.text(doc.splitTextToSize(kpi[1], W - 44), 21, y + 12);
    y += 19;
  });

  y += 6;
  doc.setFillColor(...BRAND.tealLight);
  doc.roundedRect(16, y, W - 32, 26, 2.5, 2.5, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...BRAND.obsidian);
  doc.text("Proximo Passo para Prefeituras e Secretarias", 22, y + 9);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...BRAND.slate);
  const ctaText = doc.splitTextToSize(
    "Apresente este plano ao gabinete de Saude, Educacao e Comunicacao para iniciar o piloto de 90 dias sem custo de acesso para o cidadao, conectando empresas locais (NR-1) e redes parceiras.",
    W - 44,
  );
  doc.text(ctaText, 22, y + 15.5);

  const safeSlug = targetCity
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  doc.save(`plano-implementacao-municipal-${safeSlug || "sociedade-feliz"}.pdf`);
}

export function downloadCorporatePlaybookPdf(): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const W = 210;
  paintHeaderChrome(doc, 1, 1, "Guia Corporativo · NR-1 & Multiplicacao");

  doc.setFillColor(...BRAND.obsidian);
  doc.roundedRect(16, 23, W - 32, 44, 3, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...BRAND.gold);
  doc.text("GUIA EXECUTIVO PARA EMPRESAS · NR-1 GRATUITO & IMPACTO SOCIAL", 23, 33);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(...BRAND.white);
  doc.text("NR-1 Preventiva + Bem-Estar para Equipes e Familias", 23, 44);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(218, 230, 238);
  doc.text(
    doc.splitTextToSize(
      "Como transformar a adequacao a Portaria MTE n. 1.419/2024 em engajamento humano real, multiplicacao familiar e posicionamento positivo de marca.",
      W - 46,
    ),
    23,
    52,
  );

  let y = 78;
  y = drawSectionHeading(doc, y, "01", "Jornada Corporativa em 4 Passos Praticos");

  const corpSteps = [
    ["1. Diagnostico NR-1 Gratuito Guiado por IA", "Acesse /playbook-nr1 para mapear fatores psicossociais do GRO/PGR e gerar um plano preventivo inicial com base cientifica."],
    ["2. Acesso Gratuito aos Colaboradores", "Convide a equipe a responder o PERMA+V Express (60s) e liberar trilhas de 5 a 10 min/dia na Formacao 7 Eixos."],
    ["3. Multiplicacao para as Familias (Yale)", "Estenda gratuitamente o acesso da Ciencia do Bem-Estar para os filhos adolescentes dos colaboradores — fortalecendo o lar."],
    ["4. Apoio Local & Marketplace Curado", "Opcionalmente, torne-se Empresa Apoiadora doando experiencias (cinema, teatro, livros) para os sorteios da Provinha da Alegria."],
  ];

  corpSteps.forEach((step) => {
    doc.setFillColor(...BRAND.white);
    doc.setDrawColor(...BRAND.border);
    doc.roundedRect(16, y, W - 32, 23, 2.5, 2.5, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...BRAND.teal);
    doc.text(step[0], 21, y + 8);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...BRAND.slate);
    doc.text(doc.splitTextToSize(step[1], W - 44), 21, y + 14.5);
    y += 27;
  });

  y += 6;
  y = drawSectionHeading(doc, y, "02", "Por que Empresas Apoiam o Ecossistema");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...BRAND.slate);
  const benefits = [
    "•  Conformidade preventiva: apoia a cultura de saude psicossocial alinhada a NR-1 (Portaria MTE n. 1.419/2024).",
    "•  Marca empregadora & ESG real: gera impacto mensuravel na saude emocional de colaboradores, familias e da propria cidade.",
    "•  Visibilidade etica: empresas e profissionais curados podem patrocinar sorteios locais ou integrar o Marketplace de Bem-Estar.",
  ];
  benefits.forEach((b) => {
    const lines = doc.splitTextToSize(b, W - 34);
    doc.text(lines, 18, y);
    y += lines.length * 5.2 + 4;
  });

  doc.save("guia-corporativo-nr1-sociedade-feliz.pdf");
}
