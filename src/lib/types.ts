/**
 * Live Shopping Event Calculator - Type definitions
 */

export interface CalculatorInputs {
  // Section 1 - Audience & Acquisition
  targetLiveViewers: number;
  ownedAudienceSize: number;
  ownedAttendanceRate: number; // decimal e.g. 0.02 = 2%
  talentContribution: number;
  cplv: number;

  // Section 2 - Conversion & Revenue
  liveCVR: number; // decimal
  standardAOV: number;
  gwpUptake: number; // decimal
  gwpThresholdAOV: number;
  replayCVR: number; // decimal
  organicReplayCVR: number; // decimal
  replayAOV: number;

  // Section 3 - Costs & Operations
  hypeVisitors: number;
  retargetingCPM: number;
  frequencyCap: number;
  productionCosts: number;
  productCostPercent: number; // decimal e.g. 0.35 = 35%
  variableCostPerOrder: number;
  gwpLandedCost: number;
}

export interface PreEventResult {
  viewersFromOwned: number;
  viewersFromTalent: number;
  organicViewersTotal: number;
  paidViewersRequired: number;
  preEventSpend: number;
}

export interface LiveEventResult {
  liveOrders: number;
  ordersWithGWP: number;
  ordersWithoutGWP: number;
  revenueWithGWP: number;
  revenueWithoutGWP: number;
  liveRevenue: number;
  liveNonConverters: number;
}

export interface PostEventResult {
  retargetingPool: number;
  totalImpressions: number;
  postEventSpend: number;
  totalReplayConversions: number;
  organicReplayConversions: number;
  incrementalConversions: number;
  replayRevenue: number;
}

export interface PnLResult {
  totalRevenue: number;
  totalOrders: number;
  liveOrders: number;
  replayConversions: number;
  cogs: number;
  variableCosts: number;
  gwpCosts: number;
  totalMediaSpend: number;
  totalCosts: number;
  grossProfit: number;
  profitMargin: number; // decimal
}

export type VerdictType = "GO" | "CAUTION" | "NO-GO";

export interface CalculationResult {
  preEvent: PreEventResult;
  liveEvent: LiveEventResult;
  postEvent: PostEventResult;
  pnl: PnLResult;
  verdict: VerdictType;
  mer: number;
  cpa: number;
}

export type ScenarioKey = "downside" | "base" | "upside";

export interface ScenarioMultipliers {
  liveViewers: number;
  liveCVR: number;
  replayCVR: number;
  cplv: number;
  aov: number;
}

export interface ScenarioResult {
  key: ScenarioKey;
  label: string;
  totalRevenue: number;
  grossProfit: number;
  profitMargin: number;
  verdict: VerdictType;
}

export interface SliderConfig {
  key: keyof CalculatorInputs;
  label: string;
  min: number;
  max: number;
  step: number;
  default: number;
  format: "number" | "currency" | "percent";
  tooltip: string;
}
