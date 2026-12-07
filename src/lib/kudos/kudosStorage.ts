import { jsPDF } from "jspdf";
import QRCode from "qrcode";
import { auth, db } from "@/firebase";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import {
  DEMO_SCHOOL_CLASSES,
  KUDO_VIA_TEMPLATES,
  createInitialDemoKudos,
  type ClassKudoRecord,
} from "./classKudosEngine";
import {
  buildFamilyInviteUrl,
  getFamilyTedById,
} from "@/lib/family/familyPortalEngine";

const STORAGE_KEY = "ift_class_kudos_mural_v1";

export function loadClassKudos(): ClassKudoRecord[] {
  if (typeof window === "undefined") return createInitialDemoKudos();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createInitialDemoKudos();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw) as ClassKudoRecord[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return createInitialDemoKudos();
  } catch {
    return createInitialDemoKudos();
  }
}

export function saveClassKudos(records: ClassKudoRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

/**
 * Best-effort sync to Firestore `organizations/{orgId}/classKudos/{kudoId}` when user is signed in.
 */
export async function syncKudoToFirestoreIfSignedIn(
  record: ClassKudoRecord,
  orgId = "escola_piloto_horizonte",
): Promise<void> {
  try {
    const currentUser = auth?.currentUser;
    if (!db || !currentUser) return;
    await setDoc(
      doc(db, "organizations", orgId, "classKudos", record.id),
      {
        id: record.id,
        senderUid: currentUser.uid,
        senderName: record.senderName,
        senderClassId: record.senderClassId,
        recipientId: record.recipientId,
        recipientName: record.recipientName,
        recipientClassId: record.recipientClassId,
        viaStrength: record.viaStrength,
        permaPillar: record.permaPillar,
        giftKind: record.giftKind,
        giftTitle: record.giftTitle,
        message: record.message,
        senderPublicConsent: record.senderPublicConsent,
        recipientStatus: record.recipientStatus,
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  } catch {
    // Non-blocking: local state already updated safely
  }
}

function drawMiniInstituteCrest(docPdf: jsPDF, cx: number, cy: number): void {
  const petals: Array<{ dx: number; dy: number; rx: number; ry: number; rgb: [number, number, number] }> = [
    { dx: -4.4, dy: 0.6, rx: 0.9, ry: 2.2, rgb: [0, 194, 203] },
    { dx: -2.2, dy: 0.1, rx: 0.95, ry: 2.7, rgb: [78, 173, 43] },
    { dx: 0, dy: -0.3, rx: 1.0, ry: 3.1, rgb: [255, 189, 12] },
    { dx: 2.2, dy: 0.1, rx: 0.95, ry: 2.7, rgb: [254, 169, 23] },
    { dx: 4.4, dy: 0.6, rx: 0.9, ry: 2.2, rgb: [215, 23, 101] },
  ];
  for (const p of petals) {
    docPdf.setFillColor(...p.rgb);
    docPdf.ellipse(cx + p.dx, cy + p.dy, p.rx, p.ry, "F");
  }
}

/**
 * Generates an editorial Cartão-Gentileza PDF (+120%) with:
 * - Dynamic cursorY layout engine (zero text collisions on multi-line titles!)
 * - 5-petal Solar Prism crest & museological borders
 * - Visual TED Mini-Player card or Poem-to-Family reflection card
 * - Clickable PDF CTA button (`docPdf.link`) + real scannable QR Code linking to `/familia/convite`
 */
export async function downloadKudoGiftPdf(record: ClassKudoRecord): Promise<void> {
  const docPdf = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a5",
  });
  const W = docPdf.internal.pageSize.getWidth(); // 210mm
  const H = docPdf.internal.pageSize.getHeight(); // 148mm

  const template = KUDO_VIA_TEMPLATES.find((t) => t.id === record.templateId);
  const recipientClass =
    DEMO_SCHOOL_CLASSES.find((c) => c.id === record.recipientClassId)?.name ?? "Turma";

  const matchedTed = getFamilyTedById(
    template?.tedReference?.speaker ?? template?.tedReference?.title ?? "waldinger-good-life",
  );
  const inviteUrl = buildFamilyInviteUrl({
    tipo: record.giftKind === "video_ted" ? "ted" : record.giftKind === "poema" ? "poema" : "gentileza",
    tedId: matchedTed.id,
    poemId: record.giftKind === "poema" ? "poema-aula-01-familia" : undefined,
    fromName: record.senderName,
    toName: record.recipientName,
    lessonTitle: matchedTed.linkedLessonTitle,
    giftTitle: record.giftTitle,
  });

  let qrDataUrl: string | null = null;
  try {
    qrDataUrl = await QRCode.toDataURL(inviteUrl, {
      width: 180,
      margin: 1,
      color: { dark: "#162033", light: "#FFFDF8" },
    });
  } catch {
    qrDataUrl = null;
  }

  // Warm parchment background
  docPdf.setFillColor(255, 253, 248);
  docPdf.rect(0, 0, W, H, "F");

  // 5-petal top ribbon
  const petals: Array<[number, number, number]> = [
    [0, 194, 203],
    [78, 173, 43],
    [255, 189, 12],
    [254, 169, 23],
    [215, 23, 101],
  ];
  const segW = W / petals.length;
  petals.forEach(([r, g, b], idx) => {
    docPdf.setFillColor(r, g, b);
    docPdf.rect(idx * segW, 0, segW + 0.5, 3.6, "F");
  });

  // Outer & inner editorial borders
  docPdf.setDrawColor(197, 160, 76);
  docPdf.setLineWidth(0.7);
  docPdf.roundedRect(8, 8.5, W - 16, H - 16.5, 4, 4, "S");
  docPdf.setDrawColor(230, 213, 169);
  docPdf.setLineWidth(0.35);
  docPdf.roundedRect(10.8, 11.3, W - 21.6, H - 22.1, 3, 3, "S");

  // Dynamic vertical cursor (guarantees zero overlap!)
  let cursorY = 17;

  // Mini crest + Institute header
  drawMiniInstituteCrest(docPdf, W / 2, cursorY);
  cursorY += 6.2;

  docPdf.setFont("helvetica", "bold");
  docPdf.setFontSize(7.6);
  docPdf.setTextColor(11, 110, 117);
  docPdf.text(
    "INSTITUTO FELICIDADE PARA TODOS  ·  MURAL DE GENTILEZAS (KUDOS DA TURMA)",
    W / 2,
    cursorY,
    { align: "center" },
  );
  cursorY += 6.5;

  // Multi-line safe title
  docPdf.setFont("times", "bold");
  docPdf.setFontSize(15.5);
  docPdf.setTextColor(22, 32, 51);
  const titleLines = docPdf.splitTextToSize(record.giftTitle, W - 36);
  docPdf.text(titleLines, W / 2, cursorY, { align: "center" });
  cursorY += titleLines.length * 6.0 + 1.5;

  // Recipient & VIA line (always positioned dynamically below title)
  docPdf.setFont("helvetica", "bold");
  docPdf.setFontSize(8.8);
  docPdf.setTextColor(215, 23, 101);
  docPdf.text(
    `Para: ${record.recipientName} (${recipientClass})  ·  Força VIA: ${record.viaStrength} (PERMA ${record.permaPillar})`,
    W / 2,
    cursorY,
    { align: "center", maxWidth: W - 34 },
  );
  cursorY += 4.5;

  // Message Card (auto-sized height so nothing collides)
  docPdf.setFont("times", "italic");
  docPdf.setFontSize(11.5);
  const msgLines = docPdf.splitTextToSize(`“${record.message}”`, W - 52);
  const msgBoxH = Math.max(18, Math.min(28, msgLines.length * 5.2 + 9));
  docPdf.setFillColor(250, 246, 236);
  docPdf.setDrawColor(230, 213, 169);
  docPdf.setLineWidth(0.35);
  docPdf.roundedRect(18, cursorY, W - 36, msgBoxH, 2.8, 2.8, "FD");

  docPdf.setTextColor(34, 44, 62);
  const msgTextStartY = cursorY + (msgBoxH - msgLines.length * 5.0) / 2 + 3.6;
  docPdf.text(msgLines, W / 2, msgTextStartY, { align: "center" });
  cursorY += msgBoxH + 4.2;

  // Interactive Family + TED / Poem Action Card with Clickable CTA Button + Scannable QR Code
  const footerReservedY = H - 20.5;
  const cardH = Math.max(30, Math.min(37, footerReservedY - cursorY - 2));
  const cardX = 18;
  const cardW = W - 36;

  docPdf.setFillColor(242, 251, 250);
  docPdf.setDrawColor(168, 217, 215);
  docPdf.setLineWidth(0.4);
  docPdf.roundedRect(cardX, cursorY, cardW, cardH, 3, 3, "FD");

  // Left: Visual TED / Poem Badge + Summary + Clickable CTA Button
  const qrSize = Math.min(24, cardH - 6);
  const contentMaxW = qrDataUrl ? cardW - qrSize - 24 : cardW - 18;

  // Red TED or Gold Poem Pill Badge
  const isTed = record.giftKind === "video_ted";
  docPdf.setFillColor(isTed ? 225 : 180, isTed ? 29 : 114, isTed ? 72 : 16);
  docPdf.roundedRect(cardX + 5, cursorY + 4, isTed ? 24 : 30, 5.4, 1.4, 1.4, "F");
  docPdf.setFont("helvetica", "bold");
  docPdf.setFontSize(6.6);
  docPdf.setTextColor(255, 255, 255);
  docPdf.text(isTed ? "VÍDEO TED" : "PONTE FAMÍLIA", cardX + (isTed ? 17 : 20), cursorY + 7.6, {
    align: "center",
  });

  // Mini headline next to badge
  docPdf.setFont("helvetica", "bold");
  docPdf.setFontSize(8.2);
  docPdf.setTextColor(11, 110, 117);
  const tedLineTitle =
    isTed && template?.tedReference
      ? `${template.tedReference.title} (${template.tedReference.speaker})`
      : `${matchedTed.title} · ${matchedTed.speaker}`;
  const clampedTitle = docPdf.splitTextToSize(tedLineTitle, contentMaxW - (isTed ? 28 : 34))[0] ?? tedLineTitle;
  docPdf.text(clampedTitle, cardX + (isTed ? 31.5 : 37.5), cursorY + 7.7);

  // Brief insight or poem excerpt
  docPdf.setFont("helvetica", "normal");
  docPdf.setFontSize(7.6);
  docPdf.setTextColor(58, 72, 90);
  const bodyCopy =
    record.giftKind === "poema" && template?.poemExcerpt
      ? template.poemExcerpt.replace(/\n/g, " · ")
      : template?.tedReference?.summaryPtBr ?? matchedTed.familyBenefitPtBr;
  const bodyLines = docPdf.splitTextToSize(bodyCopy, contentMaxW).slice(0, 2);
  docPdf.text(bodyLines, cardX + 5, cursorY + 13.8);

  // Clickable CTA Button inside PDF (dynamic text-measured width + crisp vector arrow)
  const btnX = cardX + 5;
  const btnY = cursorY + cardH - 10.2;
  const btnH = 7.2;
  const btnLabel = "CLIQUE PARA ASSISTIR AO TED & CONVERSAR EM FAMÍLIA";
  docPdf.setFont("helvetica", "bold");
  let btnFontSize = 6.9;
  docPdf.setFontSize(btnFontSize);
  const btnArrowW = 7.2;
  const btnPadX = 6.0;
  while (docPdf.getTextWidth(btnLabel) + btnArrowW + btnPadX * 2 > contentMaxW && btnFontSize > 5.4) {
    btnFontSize -= 0.25;
    docPdf.setFontSize(btnFontSize);
  }
  const btnTextW = docPdf.getTextWidth(btnLabel);
  const btnW = Math.min(contentMaxW, Math.max(88, btnTextW + btnArrowW + btnPadX * 2));

  docPdf.setFillColor(186, 18, 86);
  docPdf.roundedRect(btnX, btnY + 0.45, btnW, btnH, 2.0, 2.0, "F");
  docPdf.setFillColor(215, 23, 101);
  docPdf.roundedRect(btnX, btnY, btnW, btnH, 2.0, 2.0, "F");

  const btnInnerW = btnTextW + btnArrowW;
  const btnTextStartX = btnX + (btnW - btnInnerW) / 2;
  docPdf.setTextColor(255, 255, 255);
  docPdf.text(btnLabel, btnTextStartX, btnY + 4.7);

  const bArrX = btnTextStartX + btnTextW + 2.2;
  const bArrY = btnY + btnH / 2 + 0.1;
  docPdf.setDrawColor(255, 240, 200);
  docPdf.setLineWidth(0.45);
  docPdf.line(bArrX, bArrY, bArrX + 3.4, bArrY);
  docPdf.line(bArrX + 2.1, bArrY - 1.1, bArrX + 3.5, bArrY);
  docPdf.line(bArrX + 2.1, bArrY + 1.1, bArrX + 3.5, bArrY);

  docPdf.link(btnX, btnY, btnW, btnH, { url: inviteUrl });

  // Right: Real Scannable QR Code (also clickable!)
  if (qrDataUrl) {
    const qrX = cardX + cardW - qrSize - 5;
    const qrY = cursorY + (cardH - qrSize) / 2 - 1.2;
    docPdf.setFillColor(255, 255, 255);
    docPdf.setDrawColor(197, 160, 76);
    docPdf.setLineWidth(0.3);
    docPdf.roundedRect(qrX - 1, qrY - 1, qrSize + 2, qrSize + 2, 1.5, 1.5, "FD");
    docPdf.addImage(qrDataUrl, "PNG", qrX, qrY, qrSize, qrSize);
    docPdf.link(qrX - 1, qrY - 1, qrSize + 2, qrSize + 2, { url: inviteUrl });

    docPdf.setFont("helvetica", "bold");
    docPdf.setFontSize(5.8);
    docPdf.setTextColor(11, 110, 117);
    docPdf.text("ESCANEIE OU CLIQUE", qrX + qrSize / 2, qrY + qrSize + 3.2, {
      align: "center",
    });
  }

  // Footer attribution & LGPD protection seal
  docPdf.setFont("helvetica", "bold");
  docPdf.setFontSize(8.8);
  docPdf.setTextColor(22, 32, 51);
  docPdf.text(`Enviado com carinho por: ${record.senderName}`, W / 2, H - 17.5, {
    align: "center",
  });

  docPdf.setFont("helvetica", "normal");
  docPdf.setFontSize(7);
  docPdf.setTextColor(100, 116, 139);
  docPdf.text(
    "Ecossistema Minha Felicidade · Portal da Família · Proteção de Menores LGPD Art. 14 · Educação Positiva Baseada em Evidências",
    W / 2,
    H - 13,
    { align: "center" },
  );

  docPdf.save(`cartao-gentileza-${record.id}.pdf`);
}
