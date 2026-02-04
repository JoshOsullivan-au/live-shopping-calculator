/**
 * Live Shopping Event Calculator - Defaults, slider configs, scenario multipliers
 */

import type { CalculatorInputs, SliderConfig } from "./types";

export const DEFAULT_INPUTS: CalculatorInputs = {
  targetLiveViewers: 3000,
  ownedAudienceSize: 50000,
  ownedAttendanceRate: 0.02, // 2%
  talentContribution: 500,
  cplv: 1.5,

  liveCVR: 0.05, // 5%
  standardAOV: 150,
  gwpUptake: 0.4, // 40%
  gwpThresholdAOV: 200,
  replayCVR: 0.02, // 2%
  organicReplayCVR: 0.005, // 0.5%
  replayAOV: 120,

  hypeVisitors: 5000,
  retargetingCPM: 15,
  frequencyCap: 4,
  productionCosts: 2000,
  productCostPercent: 0.35, // 35%
  variableCostPerOrder: 8,
  gwpLandedCost: 15,
};

export const SCENARIO_MULTIPLIERS = {
  downside: {
    liveViewers: 0.7,
    liveCVR: 0.5,
    replayCVR: 0.4,
    cplv: 1.5,
    aov: 0.9,
  },
  base: {
    liveViewers: 1.0,
    liveCVR: 1.0,
    replayCVR: 1.0,
    cplv: 1.0,
    aov: 1.0,
  },
  upside: {
    liveViewers: 1.3,
    liveCVR: 1.5,
    replayCVR: 1.6,
    cplv: 0.75,
    aov: 1.1,
  },
} as const;

export const SLIDER_CONFIGS: SliderConfig[] = [
  // Section 1 - Audience & Acquisition
  {
    key: "targetLiveViewers",
    label: "Target live viewers",
    min: 100,
    max: 50000,
    step: 100,
    default: 3000,
    format: "number",
    tooltip:
      "Your goal for concurrent viewers during the live stream. Used to size paid acquisition.",
  },
  {
    key: "ownedAudienceSize",
    label: "Owned audience size",
    min: 1000,
    max: 1000000,
    step: 1000,
    default: 50000,
    format: "number",
    tooltip:
      "Total size of your owned audience (email, social followers, etc.) that could be notified.",
  },
  {
    key: "ownedAttendanceRate",
    label: "Owned attendance rate",
    min: 0.005,
    max: 0.1,
    step: 0.005,
    default: 0.02,
    format: "percent",
    tooltip:
      "Expected percentage of owned audience that will actually tune in. Typical range 0.5% to 10%.",
  },
  {
    key: "talentContribution",
    label: "Talent contribution (viewers)",
    min: 0,
    max: 10000,
    step: 100,
    default: 500,
    format: "number",
    tooltip: "Viewers expected to come from the host or talent's own audience.",
  },
  {
    key: "cplv",
    label: "Cost per live viewer (CPLV)",
    min: 0.5,
    max: 5,
    step: 0.1,
    default: 1.5,
    format: "currency",
    tooltip: "Average cost to acquire one live viewer via paid media (e.g. Meta, TikTok).",
  },

  // Section 2 - Conversion & Revenue
  {
    key: "liveCVR",
    label: "Live conversion rate",
    min: 0.005,
    max: 0.15,
    step: 0.005,
    default: 0.05,
    format: "percent",
    tooltip: "Percentage of live viewers who make a purchase during the stream.",
  },
  {
    key: "standardAOV",
    label: "Standard AOV ($)",
    min: 50,
    max: 500,
    step: 10,
    default: 150,
    format: "currency",
    tooltip: "Average order value for orders that do not qualify for the gift-with-purchase.",
  },
  {
    key: "gwpUptake",
    label: "GWP uptake",
    min: 0,
    max: 1,
    step: 0.05,
    default: 0.4,
    format: "percent",
    tooltip: "Percentage of live orders that qualify for the gift-with-purchase offer.",
  },
  {
    key: "gwpThresholdAOV",
    label: "GWP threshold AOV ($)",
    min: 100,
    max: 500,
    step: 25,
    default: 200,
    format: "currency",
    tooltip: "Minimum order value required to receive the gift-with-purchase. These orders drive higher AOV.",
  },
  {
    key: "replayCVR",
    label: "Replay CVR",
    min: 0.005,
    max: 0.1,
    step: 0.005,
    default: 0.02,
    format: "percent",
    tooltip: "Conversion rate when retargeting non-buyers with replay content or offers.",
  },
  {
    key: "organicReplayCVR",
    label: "Organic replay CVR",
    min: 0,
    max: 0.05,
    step: 0.0025,
    default: 0.005,
    format: "percent",
    tooltip: "Baseline conversion rate you would get without paid retargeting (incrementality baseline).",
  },
  {
    key: "replayAOV",
    label: "Replay AOV ($)",
    min: 50,
    max: 400,
    step: 10,
    default: 120,
    format: "currency",
    tooltip: "Average order value for orders from replay/retargeting conversions.",
  },

  // Section 3 - Costs & Operations
  {
    key: "hypeVisitors",
    label: "Hype / pre-event visitors",
    min: 0,
    max: 50000,
    step: 500,
    default: 5000,
    format: "number",
    tooltip: "Visitors who engaged with hype content but did not watch live. Added to retargeting pool.",
  },
  {
    key: "retargetingCPM",
    label: "Retargeting CPM ($)",
    min: 5,
    max: 50,
    step: 1,
    default: 15,
    format: "currency",
    tooltip: "Cost per thousand impressions for post-event retargeting campaigns.",
  },
  {
    key: "frequencyCap",
    label: "Frequency cap",
    min: 1,
    max: 10,
    step: 1,
    default: 4,
    format: "number",
    tooltip: "Max ad impressions per user in the retargeting pool. Total impressions = pool size × cap.",
  },
  {
    key: "productionCosts",
    label: "Production costs ($)",
    min: 0,
    max: 10000,
    step: 500,
    default: 2000,
    format: "currency",
    tooltip: "Fixed costs for producing the live event (studio, crew, etc.).",
  },
  {
    key: "productCostPercent",
    label: "Product cost %",
    min: 0.1,
    max: 0.7,
    step: 0.05,
    default: 0.35,
    format: "percent",
    tooltip: "Cost of goods sold as a percentage of revenue.",
  },
  {
    key: "variableCostPerOrder",
    label: "Variable cost per order ($)",
    min: 0,
    max: 20,
    step: 1,
    default: 8,
    format: "currency",
    tooltip: "Fulfilment, packaging, and other variable costs per order.",
  },
  {
    key: "gwpLandedCost",
    label: "GWP landed cost ($)",
    min: 0,
    max: 50,
    step: 5,
    default: 15,
    format: "currency",
    tooltip: "Cost per unit of the gift-with-purchase item (landed cost).",
  },
];

export const STORAGE_KEY = "live-shopping-calculator-inputs";
