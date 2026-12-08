import { test } from "vitest";
import assert from "node:assert/strict";
import {
  ECOSYSTEM_PHONE_ITEMS,
  ECOSYSTEM_TRACKS,
  computeCoverflowSlot,
  getItemsByTrack,
  normalizeCircularOffset,
  stepCircularIndex,
} from "./ecosystemPhoneDeckEngine";

test("catalogo do ecossistema contem 5 modulos, 7 eixos e 4 solucoes com dados completos", () => {
  assert.equal(ECOSYSTEM_TRACKS.length, 3);
  assert.equal(getItemsByTrack("adolescentes").length, 5);
  assert.equal(getItemsByTrack("educadores").length, 7);
  assert.equal(getItemsByTrack("apps").length, 4);
  assert.equal(ECOSYSTEM_PHONE_ITEMS.length, 16);

  const ids = new Set<string>();
  for (const item of ECOSYSTEM_PHONE_ITEMS) {
    assert.ok(!ids.has(item.id), `ID duplicado: ${item.id}`);
    ids.add(item.id);
    assert.equal(item.principles.length, 3);
    assert.ok(item.title.length >= 8);
    assert.ok(item.hook.length >= 20);
    assert.ok(item.deepDive.neuroMechanismTitle.length >= 10);
    assert.ok(item.deepDive.citations.length >= 2);
    assert.ok(item.deepDive.deliverables.length >= 3);
    assert.ok(item.deepDive.exploreRoute.to.startsWith("/"));
  }
});

test("stepCircularIndex navega em loop nos dois sentidos sem sair dos limites", () => {
  assert.equal(stepCircularIndex(0, 1, 5), 1);
  assert.equal(stepCircularIndex(4, 1, 5), 0);
  assert.equal(stepCircularIndex(0, -1, 5), 4);
  assert.equal(stepCircularIndex(0, -1, 7), 6);
  assert.equal(stepCircularIndex(6, 2, 7), 1);
  assert.equal(stepCircularIndex(0, 1, 0), 0);
});

test("normalizeCircularOffset produz leque simetrico para decks de 4, 5 e 7 telas", () => {
  // Deck de 5 (adolescentes) com foco no 0 -> [0, +1, +2, -2, -1]
  assert.deepEqual(
    [0, 1, 2, 3, 4].map((i) => normalizeCircularOffset(i, 0, 5)),
    [0, 1, 2, -2, -1],
  );

  // Deck de 7 (educadores) com foco no 0 -> [0, +1, +2, +3, -3, -2, -1]
  assert.deepEqual(
    [0, 1, 2, 3, 4, 5, 6].map((i) => normalizeCircularOffset(i, 0, 7)),
    [0, 1, 2, 3, -3, -2, -1],
  );

  // Deck de 4 (apps) com foco no 0 -> [0, +1, +2, -1]
  assert.deepEqual(
    [0, 1, 2, 3].map((i) => normalizeCircularOffset(i, 0, 4)),
    [0, 1, 2, -1],
  );
});

test("computeCoverflowSlot aplica hierarquia 3D rigorosa de escala, zIndex e visibilidade", () => {
  const center = computeCoverflowSlot(0, false);
  const right1 = computeCoverflowSlot(1, false);
  const left1 = computeCoverflowSlot(-1, false);
  const right2 = computeCoverflowSlot(2, false);
  const far = computeCoverflowSlot(3, false);
  const compactOuter = computeCoverflowSlot(2, true);

  assert.equal(center.isCenter, true);
  assert.equal(center.scale, 1);
  assert.equal(center.rotateYDeg, 0);
  assert.ok(center.zIndex > right1.zIndex);
  assert.ok(right1.zIndex > right2.zIndex);
  assert.ok(center.scale > right1.scale && right1.scale > right2.scale);

  // Espelhamento perfeito entre esquerda e direita
  assert.equal(left1.translateXPercent, -right1.translateXPercent);
  assert.equal(left1.rotateYDeg, -right1.rotateYDeg);
  assert.equal(left1.scale, right1.scale);

  // Cartoes alem de +-2 ficam ocultos para manter palco limpo
  assert.equal(far.visible, false);
  assert.equal(far.opacity, 0);

  // Modo compacto oculta +-2 para preservar legibilidade no mobile
  assert.equal(compactOuter.visible, false);
  assert.equal(compactOuter.interactive, false);
});

test("auditoria de CTAs: todas as rotas de experiencia gratuita sao validas e Apps & Governanca destaca NR-1, Bem-Estar no Trabalho e Governanca em Matriz", () => {
  for (const item of ECOSYSTEM_PHONE_ITEMS) {
    assert.equal(
      item.deepDive.exploreRoute.to.includes("/ciencia-do-bem-estar/modulo/"),
      false,
      `Rota 404 detectada em ${item.id}: ${item.deepDive.exploreRoute.to}`,
    );
  }

  const adolescentesRoutes = getItemsByTrack("adolescentes").map(
    (item) => item.deepDive.exploreRoute.to,
  );
  assert.deepEqual(adolescentesRoutes, [
    "/module/mentiras",
    "/module/expectativas",
    "/module/rewirements",
    "/module/hacks",
    "/module/habitos",
  ]);

  const appsRoutes = getItemsByTrack("apps").map(
    (item) => item.deepDive.exploreRoute.to,
  );
  assert.deepEqual(appsRoutes, [
    "/playbook-nr1",
    "/ciencia-da-felicidade/eixo-6",
    "/governanca-matriz",
    "/estudio-educador-ia",
  ]);
});
