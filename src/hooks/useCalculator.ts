"use client";

import { useMemo } from "react";
import type { CalculatorInputs, CalculationResult, ScenarioResult } from "@/lib/types";
import { runCalculations, runScenarioCalculations } from "@/lib/calculations";

export function useCalculator(inputs: CalculatorInputs): {
  result: CalculationResult;
  scenarioResults: ScenarioResult[];
} {
  return useMemo(() => {
    const result = runCalculations(inputs);
    const scenarioResults = runScenarioCalculations(inputs);
    return { result, scenarioResults };
  }, [inputs]);
}
