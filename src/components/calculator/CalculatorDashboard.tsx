"use client";

import type { CalculatorInputs } from "@/lib/types";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useCalculator } from "@/hooks/useCalculator";
import { DEFAULT_INPUTS, STORAGE_KEY } from "@/lib/constants";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { InputSection } from "./InputSection";
import { VerdictCard } from "./VerdictCard";
import { MetricsGrid } from "./MetricsGrid";
import { ScenarioComparison } from "./ScenarioComparison";

function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function CalculatorDashboard() {
  const [inputs, setInputs] = useLocalStorage<CalculatorInputs>(
    STORAGE_KEY,
    DEFAULT_INPUTS
  );
  const { result, scenarioResults } = useCalculator(inputs);

  const handleChange = (key: keyof CalculatorInputs, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const handleExport = () => {
    downloadJson("live-shopping-calculator-export.json", {
      inputs,
      result: {
        totalRevenue: result.pnl.totalRevenue,
        grossProfit: result.pnl.grossProfit,
        profitMargin: result.pnl.profitMargin,
        verdict: result.verdict,
        mer: result.mer,
        cpa: result.cpa,
      },
    });
  };

  const handleReset = () => {
    setInputs(DEFAULT_INPUTS);
  };

  return (
    <div className="bg-transparent">
      <div className="container mx-auto max-w-6xl rounded-2xl bg-card shadow-soft px-6 py-8 md:px-8 md:py-10">
        <header className="border-b border-border/50 pb-6 mb-8">
          <h1 className="text-heading tracking-tight text-foreground md:text-3xl">
            Live Shopping Calculator
          </h1>
          <p className="mt-1 text-body text-muted-foreground">
            Validate event profitability in under 60 seconds.
          </p>
        </header>
        <main>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <section
              className="lg:col-span-2 space-y-4"
              aria-labelledby="params-heading"
            >
              <h2
                id="params-heading"
                className="mb-2 inline-flex items-center gap-2 text-heading-sm"
              >
                Parameters
                <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                  Auto-Save
                </span>
              </h2>
              <Accordion type="multiple" defaultValue={["audience"]}>
                <InputSection
                  sectionId="audience"
                  inputs={inputs}
                  onChange={handleChange}
                />
                <InputSection
                  sectionId="conversion"
                  inputs={inputs}
                  onChange={handleChange}
                />
                <InputSection
                  sectionId="costs"
                  inputs={inputs}
                  onChange={handleChange}
                />
              </Accordion>
            </section>
            <section
              className="space-y-4 lg:sticky lg:top-6 lg:self-start"
              aria-labelledby="analysis-heading"
              role="region"
            >
              <h2
                id="analysis-heading"
                className="mb-2 text-heading-sm"
              >
                Real-time Analysis
              </h2>
              <VerdictCard result={result} />
              <MetricsGrid result={result} />
              <ScenarioComparison scenarioResults={scenarioResults} />
            </section>
          </div>
        </main>
        <footer className="mt-8 flex flex-wrap gap-4 border-t border-border/50 pt-6">
          <Button variant="outline" onClick={handleExport}>
            Export to JSON
          </Button>
          <Button variant="secondary" onClick={handleReset}>
            Reset to defaults
          </Button>
        </footer>
      </div>
    </div>
  );
}
