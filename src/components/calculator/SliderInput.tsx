"use client";

import { useId } from "react";
import type { SliderConfig } from "@/lib/types";
import type { CalculatorInputs } from "@/lib/types";
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Info } from "lucide-react";

function formatValue(value: number, format: SliderConfig["format"]): string {
  if (format === "currency") return `$${value.toFixed(2)}`;
  if (format === "percent") return `${(value * 100).toFixed(1)}%`;
  if (value >= 1000) return value.toLocaleString();
  return String(value);
}

function formatRange(config: SliderConfig): string {
  if (config.format === "percent") {
    return `${(config.min * 100).toFixed(1)}% to ${(config.max * 100).toFixed(1)}%`;
  }
  if (config.format === "currency") {
    return `$${config.min.toFixed(0)} to $${config.max.toFixed(0)}`;
  }
  return `${config.min.toLocaleString()} to ${config.max.toLocaleString()}`;
}

interface SliderInputProps {
  config: SliderConfig;
  value: number;
  onChange: (key: keyof CalculatorInputs, value: number) => void;
}

export function SliderInput({ config, value, onChange }: SliderInputProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const valueId = `${id}-value`;
  const rangeText = formatRange(config);
  const valueText = formatValue(value, config.format);

  return (
    <div
      className="space-y-3"
      role="group"
      aria-labelledby={labelId}
      aria-describedby={valueId}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <label
            id={labelId}
            className="text-sm font-medium leading-none text-foreground"
          >
            {config.label}
          </label>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                aria-label={`Definition: ${config.label}. ${config.tooltip}`}
              >
                <Info className="h-3.5 w-3.5" aria-hidden />
              </button>
            </TooltipTrigger>
            <TooltipContent side="top" className="max-w-xs">
              {config.tooltip}
            </TooltipContent>
          </Tooltip>
        </div>
        <span
          id={valueId}
          className="text-sm tabular-nums text-muted-foreground"
          aria-live="polite"
        >
          {valueText}
        </span>
      </div>
      <Slider
        id={id}
        min={config.min}
        max={config.max}
        step={config.step}
        value={[value]}
        onValueChange={([v]) => onChange(config.key, v)}
        aria-labelledby={labelId}
        aria-valuetext={valueText}
      />
      <p className="sr-only">Range: {rangeText}</p>
    </div>
  );
}
