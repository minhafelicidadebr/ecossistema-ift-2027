import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Check, Printer, Sparkles, X } from "lucide-react";
import logoInstituto from "@/curso/assets/logo-instituto.png";
import {
  formatDiplomaDatePtBr,
  loadSavedRecipientName,
  saveRecipientName,
  upsertEarnedDiploma,
  type DiplomaEdition,
  type EarnedDiploma,
} from "@/curso/lib/diplomaStorage";

interface FptDiplomaModalProps {
  open: boolean;
  onClose: () => void;
  themeTitle: string;
  speaker?: string;
  sourceId: string;
  sourceType?: "ted" | "formacao";
  ftsEarned?: number;
  defaultRecipientName?: string;
  initialEdition?: DiplomaEdition;
  issuedAtIso?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function printDiplomaViaIframe(params: {
  recipientName: string;
  themeTitle: string;
  speaker?: string;
  dateLabel: string;
  ftsEarned: number;
  edition: DiplomaEdition;
  logoAbsoluteUrl: string;
}) {
  const isChild = params.edition === "infantil";
  const mainHeading = isChild ? "DIPLOMINHA DA ALEGRIA" : "DIPLOMA DO BEM-ESTAR";
  const subtitle = isChild
    ? "de participação educativa · Passo Concluído"
    : "Certificado de participação educativa · Passo Concluído";
  const bodyCopy = isChild
    ? "por assistir com curiosidade, praticar com alegria e completar mais um passo na Ciência da Felicidade"
    : "pela conclusão da jornada ativa em Ciência da Felicidade (Assistir · Revisar · Desafio)";

  const safeName = escapeHtml(params.recipientName || "Estudante do Bem-Estar");
  const safeTheme = escapeHtml(
    params.speaker ? `${params.themeTitle} — ${params.speaker}` : params.themeTitle,
  );
  const safeDate = escapeHtml(params.dateLabel);
  const safeLogo = escapeHtml(params.logoAbsoluteUrl);

  const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>${mainHeading} — ${safeName}</title>
  <style>
    @page { size: A4 landscape; margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 297mm;
      height: 210mm;
      background: #FDFBF5;
      font-family: Georgia, "Times New Roman", serif;
      color: #261F18;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet {
      position: relative;
      width: 297mm;
      height: 210mm;
      padding: 13mm;
      background: radial-gradient(circle at 50% 35%, #FFFDF8 0%, #F8F3E6 100%);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .outer-frame {
      position: relative;
      width: 100%;
      height: 100%;
      border: 2.5px solid #C8A24A;
      padding: 4.5mm;
      background: #FDFBF5;
    }
    .inner-frame {
      position: relative;
      width: 100%;
      height: 100%;
      border: 1px solid #DFC484;
      padding: 10mm 18mm 8mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      text-align: center;
    }
    .petal-bar {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3.5px;
      background: linear-gradient(90deg, #FEA917 0%, #00C2CB 25%, #D71765 50%, #4EAD2B 75%, #FFBD0C 100%);
    }
    .logo {
      height: 15mm;
      object-fit: contain;
      margin-bottom: 2mm;
    }
    .title {
      font-size: 32pt;
      letter-spacing: 0.14em;
      font-weight: 600;
      color: #2C241B;
      margin-top: 2mm;
    }
    .subtitle {
      font-style: italic;
      font-size: 13pt;
      color: #8E6E2E;
      margin-top: 1.5mm;
    }
    .conferred {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 8.5pt;
      letter-spacing: 0.24em;
      color: #7A6E5D;
      text-transform: uppercase;
      margin-top: 6mm;
    }
    .recipient {
      font-style: italic;
      font-size: 34pt;
      color: #162033;
      border-bottom: 1px solid #D9C38C;
      padding: 1mm 16mm 2mm;
      margin-top: 2mm;
      min-width: 140mm;
    }
    .desc {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 10.5pt;
      color: #544A3D;
      margin-top: 4mm;
      max-width: 185mm;
      line-height: 1.45;
    }
    .theme {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 11pt;
      color: #261F18;
      margin-top: 2.5mm;
    }
    .fts {
      font-family: ui-monospace, SFMono-Regular, monospace;
      font-size: 9pt;
      color: #0F766E;
      font-weight: 700;
      margin-top: 2mm;
    }
    .footer-grid {
      width: 100%;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 12mm;
      margin-top: 4mm;
    }
    .sig-col {
      flex: 1;
      text-align: center;
    }
    .sig-val {
      font-size: 11.5pt;
      color: #261F18;
      padding-bottom: 2mm;
      border-bottom: 1px solid #D6C396;
      margin-bottom: 1.5mm;
    }
    .sig-label {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 7.5pt;
      letter-spacing: 0.18em;
      color: #7A6E5D;
      text-transform: uppercase;
    }
    .seal-wrap {
      width: 30mm;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .disclaimer {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 7.5pt;
      color: #8A7E6B;
      margin-top: 3mm;
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="outer-frame">
      <div class="inner-frame">
        <div class="petal-bar"></div>
        <div>
          <img src="${safeLogo}" alt="Instituto Felicidade para Todos" class="logo" />
          <div class="title">${mainHeading}</div>
          <div class="subtitle">${subtitle}</div>
        </div>
        <div>
          <div class="conferred">Conferido a</div>
          <div class="recipient">${safeName}</div>
          <div class="desc">${bodyCopy}</div>
          <div class="theme"><strong>Tema:</strong> ${safeTheme}</div>
          <div class="fts">+${params.ftsEarned} FTs · Reconhecimento de Participação Ativa</div>
        </div>
        <div style="width:100%;">
          <div class="footer-grid">
            <div class="sig-col">
              <div class="sig-val">${safeDate}</div>
              <div class="sig-label">Data</div>
            </div>
            <div class="seal-wrap">
              <svg width="76" height="86" viewBox="0 0 80 92" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M26 58L20 88L34 80L40 90L46 80L60 88L54 58" fill="#162033" opacity="0.9"/>
                <circle cx="40" cy="36" r="28" fill="#D4AF37" stroke="#A67C23" stroke-width="2"/>
                <circle cx="40" cy="36" r="22" fill="#F5DF96" stroke="#B68A2B" stroke-width="1.2" stroke-dasharray="3 2"/>
                <path d="M40 20L44.2 29.8L54.8 30.8L46.8 37.8L49.1 48.2L40 42.8L30.9 48.2L33.2 37.8L25.2 30.8L35.8 29.8L40 20Z" fill="#9A6B16"/>
              </svg>
            </div>
            <div class="sig-col">
              <div class="sig-val">Instituto Felicidade para Todos</div>
              <div class="sig-label">Organização</div>
            </div>
          </div>
          <div class="disclaimer">
            Certificado de participação educativa em Ciência da Felicidade. Reconhece dedicação e prática ativa; não representa avaliação clínica, diagnóstico ou credencial profissional.
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  iframe.setAttribute("aria-hidden", "true");
  document.body.appendChild(iframe);

  const doc = iframe.contentDocument || iframe.contentWindow?.document;
  if (!doc || !iframe.contentWindow) {
    iframe.remove();
    return;
  }

  doc.open();
  doc.write(html);
  doc.close();

  const triggerPrint = () => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      window.setTimeout(() => {
        iframe.remove();
      }, 1500);
    }
  };

  window.setTimeout(triggerPrint, 350);
}

export default function FptDiplomaModal({
  open,
  onClose,
  themeTitle,
  speaker,
  sourceId,
  sourceType = "ted",
  ftsEarned = 25,
  defaultRecipientName = "",
  initialEdition = "padrao",
  issuedAtIso,
}: FptDiplomaModalProps) {
  const [recipientName, setRecipientName] = useState(() =>
    loadSavedRecipientName(defaultRecipientName || "Estudante do Bem-Estar"),
  );
  const [edition, setEdition] = useState<DiplomaEdition>(initialEdition);
  const [savedNotice, setSavedNotice] = useState(false);
  const effectiveDateIso = issuedAtIso || new Date().toISOString();
  const dateLabel = formatDiplomaDatePtBr(effectiveDateIso);

  useEffect(() => {
    if (!open) return;
    const saved = loadSavedRecipientName(defaultRecipientName);
    if (saved) setRecipientName(saved);
  }, [open, defaultRecipientName]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const persistDiploma = (): EarnedDiploma => {
    const cleanName = recipientName.trim() || "Estudante do Bem-Estar";
    saveRecipientName(cleanName);
    const record: EarnedDiploma = {
      id: `diploma_${sourceType}_${sourceId}`,
      recipientName: cleanName,
      themeTitle,
      speaker,
      sourceType,
      sourceId,
      ftsEarned,
      issuedAtIso: effectiveDateIso,
      edition,
    };
    upsertEarnedDiploma(record);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2400);
    return record;
  };

  const handleDownloadPdf = () => {
    const record = persistDiploma();
    const logoAbs =
      typeof window !== "undefined"
        ? new URL(logoInstituto, window.location.origin).href
        : logoInstituto;
    printDiplomaViaIframe({
      recipientName: record.recipientName,
      themeTitle: record.themeTitle,
      speaker: record.speaker,
      dateLabel,
      ftsEarned: record.ftsEarned,
      edition: record.edition,
      logoAbsoluteUrl: logoAbs,
    });
  };

  const isChild = edition === "infantil";

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 bg-[#08151E]/75 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Diploma do Bem-Estar — Instituto Felicidade para Todos"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            data-testid="fpt-diploma-modal"
            className="w-full max-w-4xl rounded-2xl bg-[#FAF9F5] dark:bg-[#141A26] border border-[#DFD5C0] dark:border-[#2A3347] shadow-[0_28px_80px_rgba(8,21,30,0.55)] overflow-hidden my-auto"
          >
            {/* Modal Control Header */}
            <div className="px-5 sm:px-6 py-4 bg-white dark:bg-[#181F2E] border-b border-[#E6DFD0] dark:border-[#273043] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-9 w-9 rounded-xl bg-[#FEA917]/15 text-[#9A5B00] dark:text-[#FFBD0C] flex items-center justify-center shrink-0">
                  <Award className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF] font-semibold">
                    Passo Concluído · +{ftsEarned} FTs
                  </p>
                  <h2 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white truncate">
                    Seu Diploma está pronto para baixar ou imprimir
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela do diploma"
                className="min-w-[38px] min-h-[38px] rounded-xl border border-[#E6DFD0] dark:border-[#2A3347] text-[#4A5568] dark:text-slate-300 hover:bg-[#F3EFE6] dark:hover:bg-slate-800 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Personalization Toolbar */}
            <div className="px-5 sm:px-6 py-3.5 bg-[#F6F2E9] dark:bg-[#111622] border-b border-[#E6DFD0] dark:border-[#273043] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <label className="flex items-center gap-2.5 flex-1 min-w-0">
                <span className="text-xs font-semibold text-[#4A5568] dark:text-slate-300 whitespace-nowrap">
                  Nome no diploma:
                </span>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  maxLength={60}
                  placeholder="Digite seu nome completo"
                  data-testid="diploma-recipient-input"
                  className="flex-1 min-w-0 h-9 px-3 rounded-lg bg-white dark:bg-[#1A2233] border border-[#D9CEB8] dark:border-[#2F3A52] text-sm font-medium text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </label>

              {/* Edition Switcher: Diploma do Bem-Estar vs Diplominha da Alegria */}
              <div
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#181F2E] border border-[#E2D9C7] dark:border-[#2A3347] shrink-0"
                role="group"
                aria-label="Escolher edição do diploma"
              >
                <button
                  type="button"
                  onClick={() => setEdition("padrao")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    !isChild
                      ? "bg-[#162033] text-white dark:bg-[#2DD4BF] dark:text-[#08151E]"
                      : "text-[#4A5568] dark:text-slate-300"
                  }`}
                >
                  Diploma do Bem-Estar
                </button>
                <button
                  type="button"
                  onClick={() => setEdition("infantil")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isChild
                      ? "bg-[#FEA917] text-[#162033]"
                      : "text-[#4A5568] dark:text-slate-300"
                  }`}
                >
                  Diplominha (Escolar)
                </button>
              </div>
            </div>

            {/* Parchment Luxury Diploma Preview (Modeled after Alinharte Luxury Guilloché Standard) */}
            <div className="p-4 sm:p-7 bg-[#EFEAE0] dark:bg-[#0D121C]">
              <div
                data-testid="fpt-diploma-parchment"
                className="relative mx-auto w-full rounded-xl p-2.5 sm:p-4 shadow-[0_18px_46px_-18px_rgba(38,31,24,0.32)]"
                style={{
                  background: "radial-gradient(circle at 50% 30%, #FFFDF8 0%, #F7F1E2 100%)",
                }}
              >
                {/* Outer Antique Gold Guilloché Frame */}
                <div className="relative border-[2px] border-[#C8A24A] p-2 sm:p-3 bg-[#FDFBF5]">
                  {/* Corner Chromatic FPT Medallions */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -left-1 w-3 h-3 rounded-full bg-[#FEA917] border-2 border-[#FDFBF5]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#00C2CB] border-2 border-[#FDFBF5]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 -left-1 w-3 h-3 rounded-full bg-[#D71765] border-2 border-[#FDFBF5]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-[#4EAD2B] border-2 border-[#FDFBF5]"
                  />

                  {/* Inner Fine Hairline Frame */}
                  <div className="relative border border-[#DFC484] px-5 sm:px-10 py-6 sm:py-8 text-center space-y-5 overflow-hidden">
                    {/* 5-Petal Luminous Top Hairline */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-[3px]"
                      style={{
                        background:
                          "linear-gradient(90deg, #FEA917 0%, #00C2CB 25%, #D71765 50%, #4EAD2B 75%, #FFBD0C 100%)",
                      }}
                    />

                    {/* Brand Logo */}
                    <div className="flex flex-col items-center space-y-2.5 pt-1">
                      <img
                        src={logoInstituto}
                        alt="Instituto Felicidade para Todos"
                        className="h-10 sm:h-12 object-contain"
                      />
                      <div>
                        <h3 className="font-editorial text-2xl sm:text-4xl font-semibold tracking-[0.12em] text-[#2B2219]">
                          {isChild ? "DIPLOMINHA DA ALEGRIA" : "DIPLOMA DO BEM-ESTAR"}
                        </h3>
                        <p className="font-editorial italic text-sm sm:text-base text-[#8E6E2E] mt-1">
                          {isChild
                            ? "de participação educativa · Passo Concluído"
                            : "Certificado de participação educativa · Passo Concluído"}
                        </p>
                      </div>
                    </div>

                    {/* Recipient Block */}
                    <div className="space-y-2 py-1">
                      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7A6E5D]">
                        Conferido a
                      </p>
                      <p className="font-editorial italic text-2xl sm:text-4xl font-medium text-[#162033] border-b border-[#D9C38C] pb-2 max-w-lg mx-auto px-4 break-words">
                        {recipientName.trim() || "Estudante do Bem-Estar"}
                      </p>
                      <p className="text-xs sm:text-sm text-[#544A3D] max-w-xl mx-auto pt-1 leading-relaxed">
                        {isChild
                          ? "por assistir com curiosidade, praticar com alegria e completar mais um passo na Ciência da Felicidade"
                          : "pela conclusão da jornada ativa em Ciência da Felicidade (Assistir · Revisar · Desafio)"}
                      </p>
                      <p className="text-xs sm:text-sm text-[#261F18] font-medium">
                        <span className="font-semibold">Tema:</span> {themeTitle}
                        {speaker ? ` — ${speaker}` : ""}
                      </p>
                      <p className="font-mono text-[11px] font-semibold text-[#0F766E]">
                        +{ftsEarned} FTs · Reconhecimento de Participação Ativa
                      </p>
                    </div>

                    {/* Formal 3-Column Footer with Embossed Gold Rosette Seal */}
                    <div className="pt-3 grid grid-cols-3 items-end gap-3 sm:gap-8 max-w-2xl mx-auto">
                      <div className="text-center">
                        <p className="font-editorial text-xs sm:text-sm text-[#261F18] border-b border-[#D6C396] pb-1.5">
                          {dateLabel}
                        </p>
                        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7A6E5D] mt-1">
                          Data
                        </p>
                      </div>

                      <div className="flex justify-center">
                        <svg
                          viewBox="0 0 80 92"
                          className="w-14 h-16 sm:w-16 sm:h-[74px] drop-shadow-sm"
                          aria-hidden="true"
                        >
                          <path
                            d="M26 58L20 88L34 80L40 90L46 80L60 88L54 58"
                            fill="#162033"
                            opacity="0.9"
                          />
                          <circle
                            cx="40"
                            cy="36"
                            r="28"
                            fill="#D4AF37"
                            stroke="#A67C23"
                            strokeWidth="2"
                          />
                          <circle
                            cx="40"
                            cy="36"
                            r="22"
                            fill="#F5DF96"
                            stroke="#B68A2B"
                            strokeWidth="1.2"
                            strokeDasharray="3 2"
                          />
                          <path
                            d="M40 20L44.2 29.8L54.8 30.8L46.8 37.8L49.1 48.2L40 42.8L30.9 48.2L33.2 37.8L25.2 30.8L35.8 29.8L40 20Z"
                            fill="#9A6B16"
                          />
                        </svg>
                      </div>

                      <div className="text-center">
                        <p className="font-editorial text-xs sm:text-sm text-[#261F18] border-b border-[#D6C396] pb-1.5">
                          Instituto Felicidade para Todos
                        </p>
                        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7A6E5D] mt-1">
                          Organização
                        </p>
                      </div>
                    </div>

                    {/* Mandatory Ethical Disclaimer */}
                    <p className="text-[10px] text-[#8A7E6B] max-w-2xl mx-auto leading-relaxed pt-1">
                      Certificado de participação educativa em Ciência da Felicidade. Reconhece
                      dedicação e prática ativa; não representa avaliação clínica, diagnóstico ou
                      credencial profissional.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div className="px-5 sm:px-6 py-4 bg-white dark:bg-[#181F2E] border-t border-[#E6DFD0] dark:border-[#273043] flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-[#4A5568] dark:text-slate-300 flex items-center gap-2">
                {savedNotice ? (
                  <>
                    <Check className="h-4 w-4 text-[#4EAD2B]" aria-hidden="true" />
                    <span className="font-semibold text-[#2D7315] dark:text-[#82E45F]">
                      Diploma salvo no seu Painel de Estudante!
                    </span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 text-[#FEA917]" aria-hidden="true" />
                    <span>Salvo automaticamente em Meus Diplomas no Painel.</span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={persistDiploma}
                  className="min-h-[42px] px-4 rounded-xl border border-[#D9D0C1] dark:border-[#2A3347] bg-[#FAF9F5] dark:bg-[#0F1420] hover:bg-[#EFEAE0] dark:hover:bg-slate-800 text-xs font-semibold text-[#162033] dark:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  Salvar no Painel
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  data-testid="diploma-print-pdf-btn"
                  className="min-h-[42px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shadow-sm"
                >
                  <Printer className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Baixar PDF / Imprimir Diploma</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
