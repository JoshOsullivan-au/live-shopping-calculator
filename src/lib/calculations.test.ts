import { describe, it, expect } from "vitest";
import { runCalculations } from "./calculations";
import { DEFAULT_INPUTS } from "./constants";
import type { CalculatorInputs } from "./types";

describe("runCalculations with default inputs", () => {
  it("produces GO verdict and consistent revenue, profit, and margin", () => {
    const result = runCalculations(DEFAULT_INPUTS);

    expect(result.verdict).toBe("GO");
    expect(result.pnl.profitMargin).toBeGreaterThan(0.3);

    // With current DEFAULT_INPUTS: revenue ~44k, gross profit ~21k, margin ~47%
    expect(result.pnl.totalRevenue).toBeGreaterThanOrEqual(44000);
    expect(result.pnl.totalRevenue).toBeLessThanOrEqual(45000);
    expect(result.pnl.grossProfit).toBeGreaterThanOrEqual(20000);
    expect(result.pnl.grossProfit).toBeLessThanOrEqual(22000);
    expect(result.pnl.profitMargin).toBeGreaterThanOrEqual(0.46);
    expect(result.pnl.profitMargin).toBeLessThanOrEqual(0.5);
  });

  it("with spec validation inputs produces ~$78.5k revenue, ~$41k profit, ~52% margin, GO verdict", () => {
    const specInputs: CalculatorInputs = {
      ...DEFAULT_INPUTS,
      liveCVR: 0.12, // 12% live CVR to hit target revenue
    };
    const result = runCalculations(specInputs);

    expect(result.verdict).toBe("GO");
    expect(result.pnl.totalRevenue).toBeGreaterThanOrEqual(78000);
    expect(result.pnl.totalRevenue).toBeLessThanOrEqual(80000);
    expect(result.pnl.grossProfit).toBeGreaterThanOrEqual(40000);
    expect(result.pnl.grossProfit).toBeLessThanOrEqual(42000);
    expect(result.pnl.profitMargin).toBeGreaterThanOrEqual(0.5);
    expect(result.pnl.profitMargin).toBeLessThanOrEqual(0.54);
  });
});
