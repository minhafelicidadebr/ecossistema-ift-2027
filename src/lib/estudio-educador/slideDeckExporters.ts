import jsPDF from "jspdf";
import PptxGenJS from "pptxgenjs";

export interface GeneratedInfographicItem {
  readonly label: string;
  readonly value: string;
}

export interface GeneratedLiveSlide {
  readonly slideNumber: number;
  readonly block: string;
  readonly headline: string;
  readonly onScreenBullets: readonly string[];
  readonly infographicType: string;
  readonly infographicTitle: string;
  readonly infographicItems: readonly GeneratedInfographicItem[];
  readonly teacherNarrative: string;
  readonly neuroPrinciple: string;
  readonly visualTheme: string;
  readonly hollywoodImagePrompt: string;
  readonly sourceCitation: string;
}

export interface GeneratedLiveDeck {
  readonly deckTitle: string;
  readonly deckSubtitle: string;
  readonly durationLabel: string;
  readonly slides: readonly GeneratedLiveSlide[];
}

function sanitizeFileSlug(text: string): string {
  return (
    text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "apresentacao-15-slides"
  );
}

/**
 * Exporta a apresentação de 15 slides gerada ao vivo para PowerPoint real (.pptx)
 * com hierarquia editorial limpa, infográfico estruturado e fala do professor nas Notas do Apresentador.
 */
export async function exportGeneratedDeckToPptx(deck: GeneratedLiveDeck): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in (16:9)
  pptx.author = "Instituto Felicidade para Todos · Estúdio Educador IA";
  pptx.title = deck.deckTitle;
  pptx.subject = deck.deckSubtitle;

  deck.slides.forEach((s, idx) => {
    const slide = pptx.addSlide();
    const isCoverOrFinal = idx === 0 || idx === deck.slides.length - 1;

    if (isCoverOrFinal) {
      slide.background = { color: "0B1220" };
      // Top editorial accent line
      slide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: 13.333,
        h: 0.12,
        fill: { color: "0F766E" },
      });

      slide.addText(
        `SLIDE ${String(s.slideNumber).padStart(2, "0")} / ${String(deck.slides.length).padStart(2, "0")}  ·  ${s.block.toUpperCase()}`,
        {
          x: 0.75,
          y: 0.55,
          w: 11.8,
          h: 0.35,
          fontSize: 11,
          bold: true,
          color: "2DD4BF",
          fontFace: "Arial",
        },
      );

      slide.addText(s.headline, {
        x: 0.75,
        y: 1.35,
        w: 11.6,
        h: 1.8,
        fontSize: 34,
        bold: true,
        color: "FFFFFF",
        fontFace: "Georgia",
        valign: "top",
      });

      const bulletText = s.onScreenBullets.map((b) => ({
        text: b,
        options: { bullet: true, breakLine: true, paraSpaceAfter: 10 },
      }));

      slide.addText(bulletText, {
        x: 0.75,
        y: 3.35,
        w: 7.4,
        h: 2.8,
        fontSize: 16,
        color: "E2E8F0",
        fontFace: "Arial",
        valign: "top",
      });

      // Right infographic highlight card
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 8.5,
        y: 3.25,
        w: 4.1,
        h: 3.0,
        fill: { color: "132038" },
        line: { color: "0F766E", width: 1.2 },
      });
      slide.addText(s.infographicTitle || "Síntese Visual", {
        x: 8.75,
        y: 3.45,
        w: 3.6,
        h: 0.45,
        fontSize: 12,
        bold: true,
        color: "F59E0B",
        fontFace: "Arial",
      });
      const infoLines = s.infographicItems.slice(0, 3).map((item) => ({
        text: `${item.label}: ${item.value}`,
        options: { breakLine: true, paraSpaceAfter: 8 },
      }));
      slide.addText(infoLines, {
        x: 8.75,
        y: 4.0,
        w: 3.6,
        h: 2.0,
        fontSize: 12,
        color: "F8FAFC",
        fontFace: "Arial",
        valign: "top",
      });

      slide.addText(`Fonte PAA v4.0: ${s.sourceCitation}  ·  Instituto Felicidade para Todos`, {
        x: 0.75,
        y: 6.85,
        w: 11.8,
        h: 0.35,
        fontSize: 9.5,
        color: "94A3B8",
        fontFace: "Arial",
      });
    } else {
      // Warm editorial light content slide
      slide.background = { color: "FAF8F3" };
      slide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: 13.333,
        h: 0.1,
        fill: { color: "0F766E" },
      });

      slide.addText(
        `SLIDE ${String(s.slideNumber).padStart(2, "0")} / ${String(deck.slides.length).padStart(2, "0")}  ·  ${s.block.toUpperCase()}`,
        {
          x: 0.7,
          y: 0.4,
          w: 11.8,
          h: 0.35,
          fontSize: 10.5,
          bold: true,
          color: "0F766E",
          fontFace: "Arial",
        },
      );

      slide.addText(s.headline, {
        x: 0.7,
        y: 0.85,
        w: 11.9,
        h: 1.15,
        fontSize: 27,
        bold: true,
        color: "0F172A",
        fontFace: "Georgia",
        valign: "top",
      });

      // Left column: Key bullets
      const bullets = s.onScreenBullets.map((b) => ({
        text: b,
        options: { bullet: true, breakLine: true, paraSpaceAfter: 12 },
      }));
      slide.addText(bullets, {
        x: 0.7,
        y: 2.25,
        w: 6.8,
        h: 3.8,
        fontSize: 16,
        color: "1E293B",
        fontFace: "Arial",
        valign: "top",
      });

      // Right column: Structured Infographic Panel
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 7.85,
        y: 2.2,
        w: 4.75,
        h: 3.9,
        fill: { color: "FFFFFF" },
        line: { color: "DFD7C8", width: 1.2 },
      });
      slide.addText((s.infographicTitle || "Infográfico").toUpperCase(), {
        x: 8.1,
        y: 2.42,
        w: 4.25,
        h: 0.4,
        fontSize: 10.5,
        bold: true,
        color: "D96B16",
        fontFace: "Arial",
      });

      s.infographicItems.slice(0, 3).forEach((item, itemIdx) => {
        const yPos = 2.95 + itemIdx * 0.98;
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 8.1,
          y: yPos,
          w: 4.25,
          h: 0.82,
          fill: { color: "F4EFE4" },
        });
        slide.addText(item.label, {
          x: 8.25,
          y: yPos + 0.08,
          w: 3.95,
          h: 0.28,
          fontSize: 10,
          bold: true,
          color: "0F766E",
          fontFace: "Arial",
        });
        slide.addText(item.value, {
          x: 8.25,
          y: yPos + 0.36,
          w: 3.95,
          h: 0.4,
          fontSize: 11.5,
          color: "0F172A",
          fontFace: "Arial",
        });
      });

      // Footer
      slide.addText(
        `Neuroaprendizagem: ${s.neuroPrinciple}  |  Fonte: ${s.sourceCitation}`,
        {
          x: 0.7,
          y: 6.75,
          w: 11.9,
          h: 0.4,
          fontSize: 9,
          color: "475569",
          fontFace: "Arial",
        },
      );
    }

    // Speaker notes with full narrative + Hollywood image prompt
    slide.addNotes(
      `NARRATIVA DO PROFESSOR:\n${s.teacherNarrative}\n\nNEUROAPRENDIZAGEM:\n${s.neuroPrinciple}\n\nPROMPT FOTOGRÁFICO HOLLYWOOD:\n${s.hollywoodImagePrompt}\n\nFONTE PAA v4.0:\n${s.sourceCitation}`,
    );
  });

  await pptx.writeFile({ fileName: `${sanitizeFileSlug(deck.deckTitle)}-15-slides.pptx` });
}

/**
 * Exporta a apresentação de 15 slides gerada ao vivo para PDF 16:9 pronto para projeção ou impressão.
 */
export function exportGeneratedDeckToPdf(deck: GeneratedLiveDeck): void {
  // 16:9 widescreen in mm (297 x 167)
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: [297, 167],
  });

  deck.slides.forEach((s, idx) => {
    if (idx > 0) doc.addPage([297, 167], "landscape");
    const isDark = idx === 0 || idx === deck.slides.length - 1;

    // Background
    doc.setFillColor(isDark ? 11 : 250, isDark ? 18 : 248, isDark ? 32 : 243);
    doc.rect(0, 0, 297, 167, "F");

    // Top accent bar
    doc.setFillColor(15, 118, 110);
    doc.rect(0, 0, 297, 3.2, "F");

    // Eyebrow
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(isDark ? 45 : 15, isDark ? 212 : 118, isDark ? 191 : 110);
    doc.text(
      `SLIDE ${String(s.slideNumber).padStart(2, "0")} / ${String(deck.slides.length).padStart(2, "0")}  ·  ${s.block.toUpperCase()}`,
      16,
      14,
    );

    // Headline
    doc.setFont("times", "bold");
    doc.setFontSize(22);
    doc.setTextColor(isDark ? 255 : 15, isDark ? 255 : 23, isDark ? 255 : 42);
    const titleLines = doc.splitTextToSize(s.headline, 265);
    doc.text(titleLines.slice(0, 2), 16, 26);

    // Left column: bullets
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11.5);
    doc.setTextColor(isDark ? 226 : 30, isDark ? 232 : 41, isDark ? 240 : 59);
    let cursorY = 48;
    s.onScreenBullets.slice(0, 4).forEach((b) => {
      const wrapped = doc.splitTextToSize(`•  ${b}`, 152);
      doc.text(wrapped, 16, cursorY);
      cursorY += wrapped.length * 6.2 + 3;
    });

    // Speaker narrative box at bottom left
    doc.setFillColor(isDark ? 19 : 242, isDark ? 32 : 236, isDark ? 56 : 225);
    doc.roundedRect(16, 112, 155, 36, 3, 3, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(isDark ? 245 : 217, isDark ? 158 : 107, isDark ? 11 : 22);
    doc.text("FALA SUGERIDA DO PROFESSOR", 20, 119);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(isDark ? 226 : 30, isDark ? 232 : 41, isDark ? 240 : 59);
    const narrativeLines = doc.splitTextToSize(s.teacherNarrative, 146);
    doc.text(narrativeLines.slice(0, 4), 20, 125);

    // Right column: Infographic Panel
    doc.setFillColor(isDark ? 19 : 255, isDark ? 32 : 255, isDark ? 56 : 255);
    doc.setDrawColor(isDark ? 15 : 223, isDark ? 118 : 215, isDark ? 110 : 200);
    doc.roundedRect(180, 44, 101, 104, 3, 3, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(isDark ? 245 : 217, isDark ? 158 : 107, isDark ? 11 : 22);
    const infoTitleLines = doc.splitTextToSize((s.infographicTitle || "Infográfico").toUpperCase(), 92);
    doc.text(infoTitleLines.slice(0, 2), 185, 53);

    let infoY = 66;
    s.infographicItems.slice(0, 3).forEach((item) => {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(isDark ? 45 : 15, isDark ? 212 : 118, isDark ? 191 : 110);
      doc.text(doc.splitTextToSize(item.label, 90).slice(0, 1), 185, infoY);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(isDark ? 248 : 15, isDark ? 250 : 23, isDark ? 252 : 42);
      const valLines = doc.splitTextToSize(item.value, 90);
      doc.text(valLines.slice(0, 2), 185, infoY + 5);
      infoY += 24;
    });

    // Footer citation
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `Fonte PAA v4.0: ${s.sourceCitation}  ·  Instituto Felicidade para Todos · Estúdio Educador IA`,
      16,
      160,
    );
  });

  doc.save(`${sanitizeFileSlug(deck.deckTitle)}-15-slides.pdf`);
}
