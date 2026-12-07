import { test } from "vitest";
import assert from "node:assert/strict";
import {
  CANTRIL_COUNTRY_PRESETS,
  WHR_DETECTIVE_CHALLENGES,
  WORLD_HAPPINESS_REPORTS,
  computeCantrilSimulation,
  filterWhReports,
  getWhReportByYear,
} from "./worldHappinessReportsData.ts";
import {
  getKnowledgeCorpusStats,
  retrieveGroundedContext,
  searchCanonicalKnowledge,
} from "./hybridRagEngine.ts";

test("Acervo WHR cobre exatamente as 14 edições oficiais (2012–2026 sem 2014) com URLs oficiais válidas", () => {
  assert.equal(WORLD_HAPPINESS_REPORTS.length, 14);
  const years = WORLD_HAPPINESS_REPORTS.map((r) => r.year);
  assert.deepEqual(years, [
    2012, 2013, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026,
  ]);
  assert.equal(getWhReportByYear(2014), undefined);

  for (const ed of WORLD_HAPPINESS_REPORTS) {
    assert.equal(ed.officialEditionUrl, `https://worldhappiness.report/ed/${ed.year}/`);
    assert.ok(ed.keyFindings.length >= 3, `${ed.code} deve ter ao menos 3 achados verificados`);
    assert.ok(ed.specialChaptersPtBr.length >= 3, `${ed.code} deve ter capítulos especiais`);
    assert.ok(ed.brazilRank >= 1 && ed.brazilRank <= ed.countriesEvaluated);
    assert.ok(ed.rank1Score >= 7.0 && ed.rank1Score <= 8.5);
  }
});

test("Simulador Escala de Cantril responde monotonicamente e diferencia Finlândia, Brasil e base crítica", () => {
  const finland = CANTRIL_COUNTRY_PRESETS.find((p) => p.id === "finland-2025");
  const brazil2026 = CANTRIL_COUNTRY_PRESETS.find((p) => p.id === "brazil-2026");
  const brazil2023 = CANTRIL_COUNTRY_PRESETS.find((p) => p.id === "brazil-2023");
  assert.ok(finland && brazil2026 && brazil2023);

  const finSim = computeCantrilSimulation(finland.inputs);
  const br26Sim = computeCantrilSimulation(brazil2026.inputs);
  const br23Sim = computeCantrilSimulation(brazil2023.inputs);
  const zeroSim = computeCantrilSimulation({
    gdp: 0,
    socialSupport: 0,
    healthyLife: 0,
    freedom: 0,
    generosity: 0,
    trustNoCorruption: 0,
  });

  assert.ok(finSim.totalScore > br26Sim.totalScore);
  assert.ok(br26Sim.totalScore > br23Sim.totalScore);
  assert.equal(zeroSim.totalScore, zeroSim.dystopiaBaseline);
  assert.equal(finSim.contributions.length, 6);
  assert.ok(finSim.scientificFeedbackPtBr.includes("Nórdico"));
});

test("Filtros por era, busca textual e desafios Detetive WHR funcionam corretamente", () => {
  assert.equal(filterWhReports({ era: "all" }).length, 14);
  assert.equal(filterWhReports({ era: "foundation" }).length, 4);
  assert.equal(filterWhReports({ era: "society" }).length, 4);
  assert.equal(filterWhReports({ era: "pandemic" }).length, 3);
  assert.equal(filterWhReports({ era: "generations" }).length, 3);

  const carteiraHits = filterWhReports({ query: "carteira perdida" });
  assert.ok(carteiraHits.some((e) => e.year === 2025));

  assert.equal(WHR_DETECTIVE_CHALLENGES.length, 6);
  for (const ch of WHR_DETECTIVE_CHALLENGES) {
    assert.ok(ch.correctIndex >= 0 && ch.correctIndex < ch.options.length);
    assert.ok(ch.sourceUrl.startsWith("https://worldhappiness.report/ed/"));
  }
});

test("Hybrid RAG v3.0 indexa as 14 edições WHR e recupera citações + trava metodológica PAA", () => {
  const stats = getKnowledgeCorpusStats();
  assert.equal(stats.totals.whrEditions, 14);

  const res2024 = searchCanonicalKnowledge({
    query: "World Happiness Report 2024 faixa etaria jovens curva em U",
    kind: "whr_edition",
    limit: 3,
  });
  assert.ok(res2024.length >= 1);
  assert.equal(res2024[0].code, "WHR-2024");

  const res2026 = searchCanonicalKnowledge({
    query: "WHR 2026 redes sociais era digital adolescentes",
    kind: "whr_edition",
    limit: 3,
  });
  assert.ok(res2026.length >= 1);
  assert.equal(res2026[0].code, "WHR-2026");

  const grounded = retrieveGroundedContext({
    query: "Quais foram os principais achados do Relatório Mundial da Felicidade 2025?",
    pathname: "/ciencia-da-felicidade/eixo-7/aprender?modulo=0",
    limit: 5,
  });
  assert.ok(grounded.matches.some((m) => m.code === "WHR-2025"));
  assert.ok(
    grounded.mandatoryPaaNotes.some((n) => n.includes("14 edições oficiais")),
    "Deve injetar trava metodológica WHR PAA v3.0",
  );
});
