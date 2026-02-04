"use client";

import type { ScenarioResult } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const chartConfig = {
  revenue: {
    label: "Total Revenue",
    color: "var(--chart-1)",
  },
  profit: {
    label: "Gross Profit",
    color: "var(--chart-2)",
  },
};

interface ScenarioComparisonProps {
  scenarioResults: ScenarioResult[];
}

export function ScenarioComparison({ scenarioResults }: ScenarioComparisonProps) {
  const chartData = scenarioResults.map((s) => ({
    name: s.label,
    revenue: s.totalRevenue,
    profit: s.grossProfit,
    margin: (s.profitMargin * 100).toFixed(1),
  }));

  return (
    <Card className="rounded-xl border-border/50 shadow-soft">
      <CardHeader className="pb-2 pt-5 px-5">
        <CardTitle asChild className="text-cardTitle text-muted-foreground">
          <h3>Scenario comparison</h3>
        </CardTitle>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <ChartContainer
          config={chartConfig}
          className="h-[240px] w-full aspect-auto"
        >
          <BarChart
            data={chartData}
            margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              className="stroke-muted"
            />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value) =>
                    new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "USD",
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    }).format(Number(value))
                  }
                />
              }
            />
            <Bar
              dataKey="revenue"
              fill="var(--color-revenue)"
              radius={[4, 4, 0, 0]}
              name="Total Revenue"
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
