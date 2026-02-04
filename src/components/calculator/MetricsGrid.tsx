"use client";

import type { CalculationResult } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

function fmtCurrency(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

function fmtPercent(n: number): string {
  return `${(n * 100).toFixed(1)}%`;
}

interface MetricsGridProps {
  result: CalculationResult;
}

function MetricRows({
  rows,
}: {
  rows: { label: string; value: string }[];
}) {
  return (
    <dl className="grid gap-1 sm:grid-cols-1">
      {rows.map(({ label, value }) => (
        <div
          key={label}
          className="flex justify-between text-body gap-4 py-2.5 border-b border-border/40 last:border-0 last:pb-0"
        >
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="font-medium tabular-nums text-right">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function MetricsGrid({ result }: MetricsGridProps) {
  const { pnl, mer, cpa } = result;

  const performanceRows: { label: string; value: string }[] = [
    { label: "Total Revenue", value: fmtCurrency(pnl.totalRevenue) },
    { label: "Gross Profit", value: fmtCurrency(pnl.grossProfit) },
    { label: "Profit Margin", value: fmtPercent(pnl.profitMargin) },
    { label: "MER", value: mer.toFixed(2) },
    { label: "CPA", value: fmtCurrency(cpa) },
  ];

  const ordersAndSpendRows: { label: string; value: string }[] = [
    { label: "Total Orders", value: pnl.totalOrders.toLocaleString() },
    { label: "Live Orders", value: pnl.liveOrders.toLocaleString() },
    { label: "Replay Conversions", value: pnl.replayConversions.toLocaleString() },
    { label: "Pre-Event Spend", value: fmtCurrency(result.preEvent.preEventSpend) },
    { label: "Post-Event Spend", value: fmtCurrency(result.postEvent.postEventSpend) },
    { label: "Total Media Spend", value: fmtCurrency(pnl.totalMediaSpend) },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <Card className="rounded-xl border-border/50 shadow-soft">
        <CardHeader className="pb-2 pt-5 px-5">
          <CardTitle asChild className="text-cardTitle text-muted-foreground">
            <h3>Performance</h3>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <MetricRows rows={performanceRows} />
        </CardContent>
      </Card>
      <Card className="rounded-xl border-border/50 shadow-soft">
        <CardHeader className="pb-2 pt-5 px-5">
          <CardTitle asChild className="text-cardTitle text-muted-foreground">
            <h3>Orders & spend</h3>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <MetricRows rows={ordersAndSpendRows} />
        </CardContent>
      </Card>
    </div>
  );
}
