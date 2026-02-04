"use client";

import type { CalculationResult, VerdictType } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const verdictStyles: Record<
  VerdictType,
  { badge: string; bg: string; text: string }
> = {
  GO: {
    badge: "bg-go hover:bg-go text-white border-0",
    bg: "bg-go/10",
    text: "text-go",
  },
  CAUTION: {
    badge: "bg-caution hover:bg-caution text-white border-0",
    bg: "bg-caution/10",
    text: "text-caution",
  },
  "NO-GO": {
    badge: "bg-no-go hover:bg-no-go text-white border-0",
    bg: "bg-no-go/10",
    text: "text-no-go",
  },
};

interface VerdictCardProps {
  result: CalculationResult;
}

export function VerdictCard({ result }: VerdictCardProps) {
  const styles = verdictStyles[result.verdict];
  const marginPct = (result.pnl.profitMargin * 100).toFixed(1);

  return (
    <Card
      className={cn(
        "rounded-xl border-border/50 shadow-soft transition-shadow",
        styles.bg
      )}
      role="status"
      aria-live="polite"
    >
      <CardHeader className="pb-2 pt-5 px-5">
        <CardTitle asChild className="text-cardTitle text-muted-foreground">
          <h3>Verdict</h3>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 px-5 pb-5">
        <Badge
          className={cn(
            "rounded-full text-base font-semibold px-5 py-2 shadow-sm",
            styles.badge
          )}
        >
          {result.verdict}
        </Badge>
        <p className={cn("text-body font-medium tabular-nums", styles.text)}>
          Profit margin: {marginPct}%
        </p>
      </CardContent>
    </Card>
  );
}
