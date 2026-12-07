import { describe, expect, it } from "vitest";
import {
  DEFAULT_GRACE_PERIOD_DAYS,
  MP_SANDBOX_HOMOLOGATION_MATRIX,
  calculateSeatUpgradeProration,
  evaluateDunningStage,
  formatBrlFromCents,
  mapPreapprovalStatusToPlatformStatus,
} from "@/lib/saas-billing";

describe("saas-billing deterministic Mercado Pago SaaS engine", () => {
  it("computes proportional proration accurately for mid-cycle school seat upgrades", () => {
    const result = calculateSeatUpgradeProration({
      currentSeats: 50,
      newSeats: 100,
      unitPricePerSeatCents: 1500, // R$ 15,00 por aluno
      remainingCycleDays: 15,
      totalCycleDays: 30,
    });

    expect(result.valid).toBe(true);
    expect(result.deltaSeats).toBe(50);
    expect(result.prorationRatio).toBe(0.5);
    expect(result.proratedChargeCents).toBe(37500); // 50 * 1500 * 0.5
    expect(result.nextCycleTotalCents).toBe(150000);
  });

  it("enforces minimum (30) and self-service maximum (2000) school seat boundaries", () => {
    const belowMin = calculateSeatUpgradeProration({
      currentSeats: 20,
      newSeats: 25,
      unitPricePerSeatCents: 1500,
      remainingCycleDays: 10,
      totalCycleDays: 30,
    });
    expect(belowMin.valid).toBe(false);

    const aboveMax = calculateSeatUpgradeProration({
      currentSeats: 1000,
      newSeats: 2500,
      unitPricePerSeatCents: 1500,
      remainingCycleDays: 10,
      totalCycleDays: 30,
    });
    expect(aboveMax.valid).toBe(false);

    const downgrade = calculateSeatUpgradeProration({
      currentSeats: 120,
      newSeats: 80,
      unitPricePerSeatCents: 1500,
      remainingCycleDays: 10,
      totalCycleDays: 30,
    });
    expect(downgrade.valid).toBe(false);
    expect(downgrade.proratedChargeCents).toBe(0);
  });

  it("evaluates 7-day dunning grace period without interrupting active classrooms prematurely", () => {
    const current = evaluateDunningStage({ daysPastDue: 0, hasActivePreapproval: true });
    expect(current.stage).toBe("none");
    expect(current.accessPreserved).toBe(true);

    const reminder = evaluateDunningStage({ daysPastDue: 2, hasActivePreapproval: true });
    expect(reminder.stage).toBe("reminder_sent");
    expect(reminder.accessPreserved).toBe(true);
    expect(reminder.daysUntilSuspension).toBe(DEFAULT_GRACE_PERIOD_DAYS - 2);

    const grace = evaluateDunningStage({ daysPastDue: 5, hasActivePreapproval: false });
    expect(grace.stage).toBe("grace_period");
    expect(grace.accessPreserved).toBe(true);
    expect(grace.daysUntilSuspension).toBe(2);

    const suspended = evaluateDunningStage({ daysPastDue: 8, hasActivePreapproval: false });
    expect(suspended.stage).toBe("suspended");
    expect(suspended.accessPreserved).toBe(false);
  });

  it("maps Mercado Pago preapproval statuses to platform activation states", () => {
    expect(mapPreapprovalStatusToPlatformStatus("authorized")).toBe("approved");
    expect(mapPreapprovalStatusToPlatformStatus("pending")).toBe("pending");
    expect(mapPreapprovalStatusToPlatformStatus("paused")).toBe("rejected");
    expect(mapPreapprovalStatusToPlatformStatus("cancelled")).toBe("cancelled");
  });

  it("exposes a complete 6-scenario sandbox homologation matrix and BRL formatting", () => {
    expect(MP_SANDBOX_HOMOLOGATION_MATRIX).toHaveLength(6);
    expect(MP_SANDBOX_HOMOLOGATION_MATRIX.some((s) => s.expectedHttpStatus === 401)).toBe(true);
    expect(
      MP_SANDBOX_HOMOLOGATION_MATRIX.some((s) => s.topic === "subscription_preapproval"),
    ).toBe(true);
    expect(formatBrlFromCents(37500)).toContain("375,00");
  });
});
