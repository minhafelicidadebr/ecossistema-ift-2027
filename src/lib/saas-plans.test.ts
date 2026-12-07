import { test } from "vitest";
import assert from "node:assert/strict";
import {
  calculateModularSaasPricing,
  getBundleDiscountRate,
  resolveBundleName,
} from "./saas-plans";

test("single autonomous app receives 0% bundle discount and marks isAutonomousSingle", () => {
  const res = calculateModularSaasPricing({
    selectedIds: ["app_nr1_corporativo"],
    segment: "empresa",
    billingCycle: "mensal",
  });
  assert.equal(res.appCount, 1);
  assert.equal(res.isAutonomousSingle, true);
  assert.equal(res.bundleDiscountRate, 0);
  assert.equal(res.baseMonthlyTotal, 990);
  assert.equal(res.monthlyAfterDiscounts, 990);
  assert.equal(res.entitlements.app_nr1_corporativo.active, true);
  assert.equal(res.entitlements.app_bem_estar.active, false);
  assert.equal(res.entitlements.app_curso_7_eixos.active, false);
});

test("two selected apps receive 15% bundle discount and deduplicate duplicate IDs", () => {
  const res = calculateModularSaasPricing({
    selectedIds: ["app_curso_7_eixos", "app_nr1_corporativo", "app_nr1_corporativo"],
    segment: "empresa",
    billingCycle: "mensal",
  });
  assert.equal(res.appCount, 2);
  assert.equal(res.isAutonomousSingle, false);
  assert.equal(res.bundleDiscountRate, 0.15);
  assert.equal(res.baseMonthlyTotal, 890 + 990);
  assert.equal(res.monthlyAfterDiscounts, Math.round((890 + 990) * 0.85));
  assert.equal(
    res.bundleName,
    "Combo Corporativo Cultura + Conformidade (7 Eixos + NR-1)",
  );
});

test("three selected apps on annual cycle compound 25% suite discount with 18% annual discount", () => {
  const res = calculateModularSaasPricing({
    selectedIds: ["app_bem_estar", "app_curso_7_eixos", "app_nr1_corporativo"],
    segment: "escola",
    billingCycle: "anual",
  });
  assert.equal(res.appCount, 3);
  assert.equal(res.bundleDiscountRate, 0.25);
  assert.equal(res.annualDiscountRate, 0.18);
  const expectedBase = 490 + 690 + 790;
  const expectedMonthly = Math.round(expectedBase * 0.75 * 0.82);
  assert.equal(res.baseMonthlyTotal, expectedBase);
  assert.equal(res.monthlyAfterDiscounts, expectedMonthly);
  assert.equal(res.annualTotal, expectedMonthly * 12);
  assert.equal(res.bundleName, "Suíte Completa 360º (3 Apps Isolados)");
});

test("getBundleDiscountRate and resolveBundleName handle empty selection safely", () => {
  assert.equal(getBundleDiscountRate(0), 0);
  assert.equal(resolveBundleName([]), "Selecione ao menos 1 aplicativo");
});
