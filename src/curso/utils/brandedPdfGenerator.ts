// Branded PDF (HTML) Generator — Instituto Felicidade para Todos
// Premium identity-aligned report with full brand assets

export const BRAND = {
  name: "Instituto Felicidade para Todos",
  tagline: "Florescimento Humano · Ciência da Felicidade",
  address: "Impact HUB Brasília — SGAN 601, Lote H · Edifício Íon, Ala Amarela · Asa Norte · Brasília/DF — Brasil",
  phone: "(61) 3550-8779",
  copyright: `© ${new Date().getFullYear()} — Instituto Felicidade para Todos. Todos os direitos reservados.`,
  logos: {
    dark: "https://static.wixstatic.com/media/575677_22e0dfa7c2cd4eb896bb7a33223c585e~mv2.png/v1/fill/w_1200,h_438,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/3_edited.png",
    light: "https://static.wixstatic.com/media/575677_04ecbb3d6dcc4c2fa42da8ea5211c91f~mv2.png/v1/fill/w_1200,h_476,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/1_edited.png",
    mark: "https://static.wixstatic.com/media/575677_d31d591d518947449b2e9ccaa410bbb4~mv2.png/v1/fill/w_748,h_720,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/6_edited.png",
  },
  // Identidade extraída das marcas (laranja + dourado + grafite)
  colors: {
    primary: "#FF6B35",      // Laranja Instituto
    secondary: "#FFD700",    // Dourado florescimento
    deep: "#1a1a2e",         // Grafite cabeçalho
    deep2: "#2d2d5e",
    success: "#27ae60",
    accent: "#3498db",
  },
};

export interface BrandedReportSection {
  title: string;
  emoji?: string;
  html: string;
}

export interface BrandedReportInput {
  title: string;
  subtitle?: string;
  userName: string;
  reportId?: string;
  intro?: string;
  sections: BrandedReportSection[];
}

export function buildBrandedReportHTML(data: BrandedReportInput): string {
  const date = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
  const time = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  const id = data.reportId || (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()));
  const c = BRAND.colors;

  const sectionsHTML = data.sections
    .map(
      (s, i) => `
      <section class="section" style="${i === 0 ? "" : "page-break-inside:avoid"}">
        <div class="section-title">
          <span class="bar"></span>
          <span>${s.emoji ?? "✦"} ${s.title}</span>
        </div>
        <div class="section-body">${s.html}</div>
      </section>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>${data.title} · ${BRAND.name}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Raleway:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family:'Raleway',sans-serif; max-width:900px; margin:0 auto; padding:0 0 60px; color:#1a1a2e; line-height:1.7; background:#fff; }

  /* HERO */
  .hero { position:relative; background:linear-gradient(135deg, ${c.deep} 0%, ${c.deep2} 60%, #3a2a5e 100%); padding:48px 40px 56px; color:#fff; overflow:hidden; }
  .hero::before { content:""; position:absolute; top:-80px; right:-80px; width:280px; height:280px; border-radius:50%; background:radial-gradient(circle, ${c.primary}55, transparent 70%); }
  .hero::after { content:""; position:absolute; bottom:-60px; left:-60px; width:220px; height:220px; border-radius:50%; background:radial-gradient(circle, ${c.secondary}33, transparent 70%); }
  .hero-grid { position:relative; display:flex; align-items:center; gap:32px; z-index:2; }
  .hero-logo { height:72px; object-fit:contain; filter:drop-shadow(0 4px 12px rgba(0,0,0,0.3)); }
  .hero-text h1 { font-family:'Playfair Display',serif; font-size:30px; font-weight:800; color:${c.secondary}; line-height:1.15; letter-spacing:-0.5px; }
  .hero-text .sub { color:#e8e8f0; font-size:13px; margin-top:8px; font-weight:500; }
  .hero-meta { display:flex; gap:18px; margin-top:18px; flex-wrap:wrap; }
  .hero-meta span { font-family:'JetBrains Mono',monospace; font-size:11px; color:#bbb; padding:6px 12px; background:rgba(255,255,255,0.06); border-radius:20px; border:1px solid rgba(255,255,255,0.08); }

  /* RECIPIENT BAR */
  .recipient { margin:-24px 32px 0; position:relative; z-index:3; padding:20px 28px; background:#fff; border-radius:16px; box-shadow:0 8px 28px rgba(0,0,0,0.12); display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap; border-top:4px solid ${c.primary}; }
  .recipient .name { font-family:'Playfair Display',serif; font-size:20px; font-weight:800; color:${c.deep}; }
  .recipient .label { font-size:10px; text-transform:uppercase; letter-spacing:2px; color:#999; font-weight:700; }
  .recipient .id { font-family:'JetBrains Mono',monospace; font-size:10px; color:#bbb; }

  /* CONTENT */
  .content { padding:32px 40px 0; }
  .intro { padding:20px 24px; background:linear-gradient(135deg, ${c.primary}08, ${c.secondary}10); border-left:4px solid ${c.primary}; border-radius:12px; margin-bottom:32px; font-size:14px; color:#444; line-height:1.8; }
  .intro strong { color:${c.primary}; }

  .section { margin:32px 0; }
  .section-title { display:flex; align-items:center; gap:12px; font-family:'Playfair Display',serif; font-size:20px; color:${c.deep}; margin-bottom:18px; padding-bottom:12px; border-bottom:2px solid #f0f0f0; font-weight:700; }
  .section-title .bar { width:4px; height:22px; border-radius:4px; background:linear-gradient(to bottom, ${c.primary}, ${c.secondary}); }
  .section-body { font-size:13.5px; color:#333; }

  /* FOOTER */
  .footer { margin:60px 40px 0; padding:24px 28px; background:${c.deep}; color:#ddd; border-radius:16px; display:flex; justify-content:space-between; align-items:center; gap:20px; flex-wrap:wrap; }
  .footer-mark { display:flex; align-items:center; gap:14px; }
  .footer-mark img { height:48px; width:48px; object-fit:contain; background:rgba(255,255,255,0.06); border-radius:10px; padding:6px; }
  .footer-mark .brand { font-family:'Playfair Display',serif; font-weight:700; font-size:14px; color:${c.secondary}; }
  .footer-mark .brand-sub { font-size:10px; color:#999; margin-top:2px; }
  .footer-info { font-size:10px; color:#aaa; line-height:1.7; text-align:right; max-width:380px; }
  .footer-info .phone { color:${c.secondary}; font-weight:700; font-family:'JetBrains Mono',monospace; }
  .footer-copy { width:100%; text-align:center; padding-top:14px; margin-top:14px; border-top:1px solid rgba(255,255,255,0.08); font-size:10px; color:#777; font-family:'JetBrains Mono',monospace; }

  @media print {
    body { padding:0; }
    .footer { break-inside:avoid; }
  }
</style>
</head>
<body>

<header class="hero">
  <div class="hero-grid">
    <img class="hero-logo" src="${BRAND.logos.dark}" alt="${BRAND.name}" />
    <div class="hero-text">
      <h1>${data.title}</h1>
      <p class="sub">${data.subtitle ?? BRAND.tagline}</p>
      <div class="hero-meta">
        <span>📅 ${date}</span>
        <span>⏰ ${time}</span>
        <span>🆔 ${id.slice(0, 8).toUpperCase()}</span>
      </div>
    </div>
  </div>
</header>

<div class="recipient">
  <div>
    <div class="label">Emitido para</div>
    <div class="name">${data.userName}</div>
  </div>
  <div style="text-align:right">
    <div class="label">Documento</div>
    <div class="id">${id}</div>
  </div>
</div>

<div class="content">
  ${data.intro ? `<div class="intro">${data.intro}</div>` : ""}
  ${sectionsHTML}
</div>

<footer class="footer">
  <div class="footer-mark">
    <img src="${BRAND.logos.mark}" alt="Marca IFT" />
    <div>
      <div class="brand">${BRAND.name}</div>
      <div class="brand-sub">${BRAND.tagline}</div>
    </div>
  </div>
  <div class="footer-info">
    📍 ${BRAND.address}<br/>
    📞 <span class="phone">${BRAND.phone}</span>
  </div>
  <div class="footer-copy">${BRAND.copyright} · Documento gerado em ${date} ${time}</div>
</footer>

</body>
</html>`;
}

export function downloadBrandedReport(input: BrandedReportInput, filename?: string) {
  const html = buildBrandedReportHTML(input);
  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const safe = (input.userName || "usuario").replace(/\s+/g, "-").toLowerCase();
  a.href = url;
  a.download = filename || `ift-${safe}-${new Date().toISOString().split("T")[0]}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  // Persist a record of this download for the PDF Library
  try {
    const key = "ift-pdf-library-v1";
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    list.unshift({ id: crypto.randomUUID?.() || String(Date.now()), title: input.title, userName: input.userName, createdAt: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(list.slice(0, 20)));
  } catch {
    // Ignore storage errors
  }
}
