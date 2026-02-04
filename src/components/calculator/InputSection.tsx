"use client";

import type { CalculatorInputs } from "@/lib/types";
import { SLIDER_CONFIGS } from "@/lib/constants";
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { SliderInput } from "./SliderInput";

const SECTION_CONFIG: {
  id: string;
  title: string;
  start: number;
  end: number;
}[] = [
  { id: "audience", title: "Audience & Acquisition", start: 0, end: 5 },
  { id: "conversion", title: "Conversion & Revenue", start: 5, end: 12 },
  { id: "costs", title: "Costs & Operations", start: 12, end: 19 },
];

interface InputSectionProps {
  sectionId: "audience" | "conversion" | "costs";
  inputs: CalculatorInputs;
  onChange: (key: keyof CalculatorInputs, value: number) => void;
}

export function InputSection({ sectionId, inputs, onChange }: InputSectionProps) {
  const section = SECTION_CONFIG.find((s) => s.id === sectionId);
  if (!section) return null;
  const configs = SLIDER_CONFIGS.slice(section.start, section.end);

  const triggerId = `accordion-trigger-${sectionId}`;
  return (
    <AccordionItem value={sectionId} aria-labelledby={triggerId}>
      <AccordionTrigger id={triggerId} className="py-4 text-left">
        {section.title}
      </AccordionTrigger>
      <AccordionContent>
        <div className="space-y-6 pt-2 pb-1">
          {configs.map((config) => (
            <SliderInput
              key={config.key}
              config={config}
              value={inputs[config.key] as number}
              onChange={onChange}
            />
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
