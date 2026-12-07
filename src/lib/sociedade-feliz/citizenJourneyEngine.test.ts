import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  analyzePermaVExpress,
  buildCitizenTrackRecommendation,
  buildMunicipalObservatorySnapshot,
  validateCitizenRegistration,
  VERIFIED_CIVIC_EVIDENCE,
  type CitizenRegistration,
  type PermaVExpressScores,
} from "./citizenJourneyEngine";

const VALID_REG: CitizenRegistration = {
  name: "Mariana Silva",
  email: "mariana@exemplo.org.br",
  whatsapp: "(11) 98765-4321",
  city: "Campinas",
  state: "SP",
  isUnder18: false,
  lgpdAccepted: true,
};

const BALANCED_PERMA: PermaVExpressScores = {
  P: 7,
  E: 6,
  R: 8,
  M: 7,
  A: 6,
  V: 4, // menor alavanca -> Vitalidade
};

describe("citizenJourneyEngine — Validação LGPD & Cadastro", () => {
  it("aprova cadastro completo com e-mail, WhatsApp, cidade, UF e aceite LGPD", () => {
    const res = validateCitizenRegistration(VALID_REG);
    assert.equal(res.valid, true);
    assert.deepEqual(res.errors, {});
    assert.equal(res.requiresGuardianNotice, false);
  });

  it("bloqueia cadastro sem aceite LGPD, e-mail inválido ou WhatsApp curto", () => {
    const res = validateCitizenRegistration({
      name: "A",
      email: "invalido",
      whatsapp: "12345",
      city: "",
      state: "S",
      isUnder18: true,
      lgpdAccepted: false,
    });
    assert.equal(res.valid, false);
    assert.ok(res.errors.name);
    assert.ok(res.errors.email);
    assert.ok(res.errors.whatsapp);
    assert.ok(res.errors.city);
    assert.ok(res.errors.state);
    assert.ok(res.errors.lgpdAccepted);
    assert.equal(res.requiresGuardianNotice, true);
  });
});

describe("citizenJourneyEngine — Cálculo PERMA+V Express", () => {
  it("calcula índice global, ponto forte e principal alavanca corretamente", () => {
    const analysis = analyzePermaVExpress(BALANCED_PERMA);
    assert.equal(analysis.overallPercent, 63);
    assert.equal(analysis.strongest.key, "R");
    assert.equal(analysis.strongest.percent, 80);
    assert.equal(analysis.priorityLever.key, "V");
    assert.equal(analysis.priorityLever.percent, 40);
  });

  it("aplica clamp seguro em valores fora do intervalo 0-10", () => {
    const analysis = analyzePermaVExpress({
      P: 15,
      E: -3,
      R: 5,
      M: 5,
      A: 5,
      V: 5,
    });
    const pDim = analysis.dimensions.find((d) => d.key === "P");
    const eDim = analysis.dimensions.find((d) => d.key === "E");
    assert.equal(pDim?.percent, 100);
    assert.equal(eDim?.percent, 0);
  });
});

describe("citizenJourneyEngine — Roteamento Inteligente de Trilha", () => {
  it("direciona perfil empresa para o Hub NR-1 Gratuito", () => {
    const rec = buildCitizenTrackRecommendation({
      profile: "empresa",
      intention: "nr1_empresa",
      dailyMinutes: 10,
      permaScores: BALANCED_PERMA,
      registration: VALID_REG,
    });
    assert.equal(rec.programId, "nr1_gratuito");
    assert.equal(rec.startRoute, "/playbook-nr1");
  });

  it("direciona jovem/estudante para o módulo de Ciência do Bem-Estar conectado à alavanca PERMA+V", () => {
    const rec = buildCitizenTrackRecommendation({
      profile: "jovem",
      intention: "jovens_escola",
      dailyMinutes: 5,
      permaScores: BALANCED_PERMA,
      registration: { ...VALID_REG, isUnder18: true },
    });
    assert.equal(rec.programId, "ciencia_bem_estar");
    assert.equal(rec.startRoute, "/module/hacks");
  });

  it("direciona gestor público para o Eixo 07 (Relatório Mundial da Felicidade)", () => {
    const rec = buildCitizenTrackRecommendation({
      profile: "gestor_publico",
      intention: "municipio",
      dailyMinutes: 20,
      permaScores: BALANCED_PERMA,
      registration: VALID_REG,
    });
    assert.equal(rec.programId, "formacao_7_eixos");
    assert.equal(rec.startRoute, "/ciencia-da-felicidade/eixo-7/aprender");
  });

  it("direciona cidadão adulto para o eixo correspondente à menor dimensão PERMA+V", () => {
    const rec = buildCitizenTrackRecommendation({
      profile: "cidadao",
      intention: "saude_emocional",
      dailyMinutes: 10,
      permaScores: BALANCED_PERMA, // V -> Eixo 06
      registration: VALID_REG,
    });
    assert.equal(rec.programId, "formacao_7_eixos");
    assert.equal(rec.startRoute, "/ciencia-da-felicidade/eixo-6/aprender");
  });
});

describe("citizenJourneyEngine — Observatório Municipal Anonimizado & PAA v4.0", () => {
  it("sinaliza explicitamente que é simulação demonstrativa e nunca expõe PII", () => {
    const snap = buildMunicipalObservatorySnapshot("Curitiba", "PR", BALANCED_PERMA);
    assert.equal(snap.isDemonstrativeSimulation, true);
    assert.equal(snap.piiExposed, false);
    assert.equal(snap.cityLabel, "Curitiba — PR");
    assert.equal(snap.anonymizedIndicators.length, 6);
    const serialized = JSON.stringify(snap);
    assert.ok(!serialized.includes(VALID_REG.email));
    assert.ok(!serialized.includes(VALID_REG.whatsapp));
  });

  it("mantém fontes verificadas preenchidas em todos os indicadores PAA v4.0", () => {
    assert.ok(VERIFIED_CIVIC_EVIDENCE.length >= 4);
    for (const item of VERIFIED_CIVIC_EVIDENCE) {
      assert.ok(item.source.length > 5);
      assert.ok(item.metric.length > 0);
    }
  });
});
