// PDF Generator utility - generates downloadable HTML-based reports
import { permaFramework } from "@/curso/data/courseData";
import { axis1Modules, TOTAL_IFT_AXIS1, TOTAL_IFT_PER_MODULE } from "@/curso/data/axis1Content";

interface PDFData {
  userName: string;
  points: number;
  level: { name: string; emoji: string; id: number };
  moduleProgress: { name: string; completed: boolean; pointsEarned: number; totalPoints: number }[];
  permaScores: { dimension: string; name: string; score: number }[];
}

function calcStats(scores: number[]) {
  const n = scores.length;
  const mean = scores.reduce((a, b) => a + b, 0) / n;
  const variance = scores.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / n;
  const stdDev = Math.sqrt(variance);
  const cv = mean > 0 ? (stdDev / mean) * 100 : 0;
  const min = Math.min(...scores);
  const max = Math.max(...scores);
  return { mean: Math.round(mean), stdDev: Math.round(stdDev * 10) / 10, cv: Math.round(cv * 10) / 10, min, max };
}

export function generateProgressPDF(data: PDFData) {
  const date = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
  const time = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

  const completedModules = data.moduleProgress.filter(m => m.completed).length;
  const totalModules = data.moduleProgress.length;
  const moduleProgressPct = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;
  const generalProgressPct = TOTAL_IFT_AXIS1 > 0 ? Math.round((data.points / TOTAL_IFT_AXIS1) * 100) : 0;

  const scoreValues = data.permaScores.map(s => s.score);
  const stats = calcStats(scoreValues);
  const lowestDim = data.permaScores.reduce((a, b) => a.score < b.score ? a : b);
  const highestDim = data.permaScores.reduce((a, b) => a.score > b.score ? a : b);

  let balanceLabel = "Excelente equilíbrio";
  let balanceColor = "#27ae60";
  if (stats.cv > 30) { balanceLabel = "Desequilíbrio significativo"; balanceColor = "#e74c3c"; }
  else if (stats.cv > 20) { balanceLabel = "Equilíbrio moderado"; balanceColor = "#f39c12"; }
  else if (stats.cv > 10) { balanceLabel = "Bom equilíbrio"; balanceColor = "#2ecc71"; }

  const permaColors: Record<string, string> = { P: "#FFD700", E: "#FF6B35", R: "#e74c3c", M: "#27ae60", A: "#3498db", V: "#9b59b6" };

  const permaVisualCards = data.permaScores.map(s => {
    const color = permaColors[s.dimension] || "#FF6B35";
    return `
      <div style="text-align:center;padding:20px 12px;background:linear-gradient(135deg, ${color}08, ${color}15);border-radius:16px;border:2px solid ${color}30;flex:1;min-width:100px">
        <div style="width:56px;height:56px;border-radius:50%;background:${color};color:white;display:flex;align-items:center;justify-content:center;margin:0 auto 10px;font-size:24px;font-weight:800;font-family:'Playfair Display',serif;box-shadow:0 4px 15px ${color}40">${s.dimension}</div>
        <div style="font-size:28px;font-weight:800;color:${color};font-family:'JetBrains Mono',monospace">${s.score}%</div>
        <div style="font-size:11px;color:#555;margin-top:4px;font-weight:600">${s.name}</div>
        <div style="margin-top:8px;height:6px;background:#f0f0f0;border-radius:4px;overflow:hidden">
          <div style="height:100%;width:${s.score}%;background:${color};border-radius:4px"></div>
        </div>
      </div>`;
  }).join("");

  const moduleRows = data.moduleProgress.map((m, i) => {
    const modPct = m.totalPoints > 0 ? Math.round((m.pointsEarned / m.totalPoints) * 100) : (m.completed ? 100 : 0);
    const statusColor = m.completed ? "#27ae60" : "#FF6B35";
    const statusBg = m.completed ? "#27ae6010" : "#FF6B3510";
    return `<tr style="background:${i % 2 === 0 ? '#fafafa' : '#fff'}">
      <td style="padding:14px 12px;text-align:center;font-size:20px">${m.completed ? "✅" : "⬜"}</td>
      <td style="padding:14px 12px;font-weight:600;font-size:14px">${m.name}</td>
      <td style="padding:14px 12px">
        <div style="background:#eee;border-radius:10px;height:10px;overflow:hidden;position:relative">
          <div style="background:linear-gradient(90deg,${statusColor},${m.completed ? '#2ecc71' : '#FFD700'});height:100%;width:${modPct}%;border-radius:10px;transition:width 0.5s"></div>
        </div>
      </td>
      <td style="padding:14px 12px;text-align:center;font-weight:800;font-size:16px;color:${statusColor};font-family:'JetBrains Mono',monospace">${modPct}%</td>
      <td style="padding:14px 12px;text-align:center;font-size:12px;color:#888;font-family:'JetBrains Mono',monospace">${m.pointsEarned}/${m.totalPoints}</td>
      <td style="padding:14px 12px;text-align:center">
        <span style="display:inline-block;padding:4px 12px;border-radius:20px;font-size:11px;font-weight:700;background:${statusBg};color:${statusColor}">${m.completed ? "✓ Completo" : "⏳ Pendente"}</span>
      </td>
    </tr>`;
  }).join("");

  const radarSize = 200;
  const radarCenter = radarSize / 2;
  const radarRadius = 75;
  const radarAngles = data.permaScores.map((_, i) => (Math.PI * 2 * i) / data.permaScores.length - Math.PI / 2);
  const radarPoints = data.permaScores.map((s, i) => {
    const r = (s.score / 100) * radarRadius;
    return `${radarCenter + r * Math.cos(radarAngles[i])},${radarCenter + r * Math.sin(radarAngles[i])}`;
  }).join(" ");
  const radarGrids = [25, 50, 75, 100].map(pct => {
    const r = (pct / 100) * radarRadius;
    const pts = radarAngles.map(a => `${radarCenter + r * Math.cos(a)},${radarCenter + r * Math.sin(a)}`).join(" ");
    return `<polygon points="${pts}" fill="none" stroke="#e0e0e0" stroke-width="0.5"/>`;
  }).join("");
  const radarLabels = data.permaScores.map((s, i) => {
    const labelR = radarRadius + 18;
    const x = radarCenter + labelR * Math.cos(radarAngles[i]);
    const y = radarCenter + labelR * Math.sin(radarAngles[i]);
    return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" fill="${permaColors[s.dimension]}" font-size="12" font-weight="800" font-family="Raleway,sans-serif">${s.dimension}</text>`;
  }).join("");

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Relatório PERMA+V — ${data.userName}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Raleway:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family:'Raleway',sans-serif; max-width:900px; margin:0 auto; padding:40px 30px; color:#1a1a2e; line-height:1.7; background:#fff; }
  
  .header { text-align:center; padding:40px 30px; margin:-40px -30px 40px; background:linear-gradient(135deg, #1a1a2e 0%, #2d2d5e 100%); border-radius:0 0 24px 24px; }
  .header h1 { font-family:'Playfair Display',serif; color:#FFD700; font-size:26px; margin-bottom:4px; }
  .header .student { font-size:24px; font-weight:800; color:#fff; margin:12px 0 6px; letter-spacing:-0.5px; }
  .header .subtitle { color:#aaa; font-size:13px; }
  .header .meta { color:#666; font-size:11px; margin-top:8px; font-family:'JetBrains Mono',monospace; }
  
  .stats-row { display:flex; gap:16px; margin:0 -30px; padding:0 30px; margin-top:-30px; position:relative; z-index:2; }
  .stat-card { flex:1; text-align:center; padding:24px 14px; background:#fff; border-radius:16px; box-shadow:0 4px 20px rgba(0,0,0,0.08); border:1px solid #f0f0f0; }
  .stat-card .icon { font-size:24px; margin-bottom:6px; }
  .stat-card .value { font-size:32px; font-weight:800; color:#FF6B35; font-family:'JetBrains Mono',monospace; line-height:1.1; }
  .stat-card .label { font-size:10px; color:#999; margin-top:4px; text-transform:uppercase; letter-spacing:1.5px; font-weight:600; }
  
  .section { margin:40px 0; }
  .section-title { font-family:'Playfair Display',serif; font-size:20px; color:#1a1a2e; display:flex; align-items:center; gap:10px; margin-bottom:20px; padding-bottom:12px; border-bottom:2px solid #f0f0f0; }
  .section-title .bar { width:4px; height:24px; border-radius:4px; background:linear-gradient(to bottom, #FF6B35, #FFD700); }
  
  .perma-cards { display:flex; gap:12px; flex-wrap:wrap; }
  
  .radar-container { display:flex; justify-content:center; margin:24px 0; }
  
  table { width:100%; border-collapse:separate; border-spacing:0; border-radius:12px; overflow:hidden; box-shadow:0 2px 12px rgba(0,0,0,0.04); }
  th { background:linear-gradient(135deg, #1a1a2e, #2d2d5e); color:#fff; padding:14px 12px; text-align:left; font-size:10px; text-transform:uppercase; letter-spacing:2px; font-weight:700; }
  td { border-bottom:1px solid #f5f5f5; font-size:13px; }
  
  .insight-box { padding:24px; background:linear-gradient(135deg, #fff8f0, #fff5e6); border-radius:16px; border-left:5px solid #FFD700; margin:24px 0; }
  .insight-box strong { color:#FF6B35; }
  
  .balance-badge { display:inline-flex; align-items:center; gap:6px; padding:8px 20px; border-radius:20px; font-size:13px; font-weight:700; }
  
  .formula-box { padding:20px; background:#f8f8fc; border-radius:12px; font-family:'JetBrains Mono',monospace; font-size:11px; color:#555; line-height:2; border:1px solid #eee; }
  
  .footer { text-align:center; margin-top:50px; padding-top:24px; border-top:2px solid #f0f0f0; }
  .footer p { color:#bbb; font-size:11px; margin:2px 0; }
  .footer .brand { color:#FF6B35; font-weight:700; font-size:12px; }
  
  .progress-main { height:14px; background:#f0f0f0; border-radius:10px; overflow:hidden; margin:12px 0; box-shadow:inset 0 1px 3px rgba(0,0,0,0.1); }
  .progress-main .fill { height:100%; border-radius:10px; background:linear-gradient(90deg, #FF6B35, #FFD700, #27ae60); background-size:200% 100%; }
  
  @media print { body { padding:20px; } .header { margin:-20px -20px 30px; } }
</style>
</head>
<body>
<div class="header">
  <h1>🌸 Relatório de Florescimento PERMA+V</h1>
  <p class="student">${data.userName}</p>
  <p class="subtitle">Eixo 1 — A Ciência da Felicidade como Ferramenta do Florescimento Humano</p>
  <p class="meta">${date} às ${time} · Instituto Felicidade para Todos</p>
</div>

<div class="stats-row">
  <div class="stat-card">
    <div class="icon">⭐</div>
    <div class="value">${data.points}</div>
    <div class="label">Pontos IFT</div>
  </div>
  <div class="stat-card">
    <div class="icon">${data.level.emoji}</div>
    <div class="value" style="font-size:14px;color:#1a1a2e">${data.level.name}</div>
    <div class="label">Nível ${data.level.id}</div>
  </div>
  <div class="stat-card">
    <div class="icon">📈</div>
    <div class="value">${generalProgressPct}%</div>
    <div class="label">Progresso Geral</div>
  </div>
  <div class="stat-card">
    <div class="icon">🎯</div>
    <div class="value" style="color:#27ae60">${stats.mean}%</div>
    <div class="label">Média PERMA+V</div>
  </div>
</div>

<div style="margin-top:30px">
  <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;color:#888;margin-bottom:4px">
    <span>Progresso Geral do Eixo 1</span>
    <span style="color:#FF6B35;font-weight:800">${data.points} / ${TOTAL_IFT_AXIS1} IFT (${generalProgressPct}%)</span>
  </div>
  <div class="progress-main"><div class="fill" style="width:${generalProgressPct}%"></div></div>
</div>

<div class="section">
  <div class="section-title"><div class="bar"></div> 📊 Perfil PERMA+V</div>
  <div class="perma-cards">${permaVisualCards}</div>
  
  <div class="radar-container">
    <svg width="${radarSize}" height="${radarSize}" viewBox="0 0 ${radarSize} ${radarSize}">
      ${radarGrids}
      <polygon points="${radarPoints}" fill="rgba(255,107,53,0.15)" stroke="#FF6B35" stroke-width="2"/>
      ${data.permaScores.map((s, i) => {
        const r = (s.score / 100) * radarRadius;
        const x = radarCenter + r * Math.cos(radarAngles[i]);
        const y = radarCenter + r * Math.sin(radarAngles[i]);
        return `<circle cx="${x}" cy="${y}" r="4" fill="${permaColors[s.dimension]}" stroke="white" stroke-width="1.5"/>`;
      }).join("")}
      ${radarLabels}
    </svg>
  </div>
  
  <div style="text-align:center;margin:16px 0">
    <span class="balance-badge" style="background:${balanceColor}15;color:${balanceColor};border:1px solid ${balanceColor}30">
      ● ${balanceLabel} · CV = ${stats.cv}%
    </span>
  </div>
</div>

<div class="insight-box">
  <div style="font-size:14px;font-weight:700;margin-bottom:8px">💡 Análise Estatística Personalizada</div>
  <p style="font-size:13px;color:#444;line-height:1.8">
    Sua dimensão mais forte é <strong>${highestDim.name}</strong> (${highestDim.score}%).
    A dimensão com maior oportunidade de crescimento é <strong>${lowestDim.name}</strong> (${lowestDim.score}%).
    A diferença entre elas é de <strong>${highestDim.score - lowestDim.score} pontos percentuais</strong>.
    ${stats.cv > 20 ? `O coeficiente de variação (${stats.cv}%) indica desequilíbrio — recomenda-se práticas focadas em ${lowestDim.name}.` : `O coeficiente de variação (${stats.cv}%) indica bom equilíbrio entre suas dimensões PERMA+V.`}
  </p>
  <p style="font-size:11px;color:#999;margin-top:8px;font-family:'JetBrains Mono',monospace">
    μ = ${stats.mean}% · σ = ${stats.stdDev} · Min = ${stats.min}% · Max = ${stats.max}%
  </p>
</div>

<div class="section">
  <div class="section-title"><div class="bar"></div> 📚 Progresso nos Módulos</div>
  <p style="font-size:13px;color:#666;margin-bottom:16px">
    <strong style="color:#FF6B35">${completedModules}</strong> de <strong>${totalModules}</strong> módulos completos
    <span style="display:inline-block;padding:2px 10px;border-radius:12px;background:#FF6B3515;color:#FF6B35;font-weight:700;font-size:12px;margin-left:8px">${moduleProgressPct}%</span>
  </p>
  <table>
    <thead><tr><th></th><th>Módulo</th><th style="width:120px">Progresso</th><th style="text-align:center">%</th><th style="text-align:center">IFT</th><th style="text-align:center">Status</th></tr></thead>
    <tbody>${moduleRows}</tbody>
  </table>
</div>

<div class="section">
  <div class="section-title"><div class="bar"></div> 📐 Metodologia de Cálculo</div>
  <div class="formula-box">
    <strong>Progresso Geral (%)</strong> = (Σ IFT_earned / ${TOTAL_IFT_AXIS1}) × 100<br>
    <strong>Progresso por Módulo (%)</strong> = (IFT_earned_módulo / ${TOTAL_IFT_PER_MODULE}) × 100<br>
    <strong>Score PERMA+V (%)</strong> = (Σ respostas / (n_questões × 10)) × 100<br>
    <strong>Índice de Florescimento</strong> = μ(P, E, R, M, A, V)<br>
    <strong>Desvio Padrão</strong> = √(Σ(xᵢ - μ)² / n)<br>
    <strong>Coef. Variação (CV)</strong> = (σ / μ) × 100<br>
    <br>
    <strong>Ref.:</strong> Seligman, M.E.P. (2011). Flourish. Free Press.
  </div>
</div>

<div class="footer">
  <p class="brand">🌸 Instituto Felicidade para Todos · Plataforma AlegrIA EdTech</p>
  <p>© ${new Date().getFullYear()} · Relatório gerado automaticamente com base em auto-avaliação e atividades completadas</p>
  <p style="font-size:9px;margin-top:6px;font-family:'JetBrains Mono',monospace;color:#ccc">
    ID: ${crypto.randomUUID?.() || Date.now()} · ${date} ${time}
  </p>
</div>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `relatorio-perma-v-${data.userName.replace(/\s/g, "-").toLowerCase()}-${new Date().toISOString().split("T")[0]}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
