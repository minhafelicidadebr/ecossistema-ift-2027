import express from "express";
import { z } from "zod";
import {
  SAAS_APP_CATALOG,
  calculateModularSaasPricing,
  type SaasAppId,
} from "../../src/lib/saas-plans.ts";
import { saveSaasQuote } from "../nr1/nr1-store.ts";

const quoteSchema = z.object({
  contactName: z.string().trim().min(2, "Informe seu nome completo.").max(120),
  email: z.string().trim().email("Informe um e-mail válido.").max(180),
  organization: z.string().trim().max(160).optional().default("Uso Individual"),
  segment: z.enum(["individual", "escola", "empresa", "consultoria"]),
  billingCycle: z.enum(["mensal", "anual"]),
  selectedApps: z
    .array(z.enum(["app_bem_estar", "app_curso_7_eixos", "app_nr1_corporativo"]))
    .min(1, "Selecione ao menos 1 aplicativo.")
    .max(3),
});

export function createSaasRouter(): express.Router {
  const router = express.Router();

  router.get("/catalog", (_req, res) => {
    res.json({
      apps: SAAS_APP_CATALOG,
      bundleDiscounts: {
        singleApp: 0,
        twoApps: 0.15,
        threeApps: 0.25,
        annualCycleExtra: 0.18,
      },
    });
  });

  router.post("/quote", async (req, res) => {
    const parsed = quoteSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Dados inválidos para gerar o plano modular.",
      });
      return;
    }

    const pricing = calculateModularSaasPricing({
      selectedIds: parsed.data.selectedApps as SaasAppId[],
      segment: parsed.data.segment,
      billingCycle: parsed.data.billingCycle,
    });

    const saved = await saveSaasQuote({
      organization: parsed.data.organization || "Uso Individual",
      contactName: parsed.data.contactName,
      email: parsed.data.email,
      segment: parsed.data.segment,
      billingCycle: parsed.data.billingCycle,
      selectedApps: pricing.selectedApps.map((a) => a.id),
      bundleName: pricing.bundleName,
      monthlyTotalBrl: pricing.monthlyAfterDiscounts,
      annualTotalBrl: pricing.annualTotal,
      entitlementStatus: pricing.isAutonomousSingle ? "reserved_trial" : "proposal_sent",
    });

    res.status(201).json({
      ok: true,
      quoteId: saved.id,
      pricing,
      entitlements: pricing.entitlements,
    });
  });

  return router;
}
