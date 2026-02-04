/**
 * Live Shopping Event Calculator - Pure calculation logic (4 linked calculators + verdict)
 */

import type {
  CalculatorInputs,
  PreEventResult,
  LiveEventResult,
  PostEventResult,
  PnLResult,
  CalculationResult,
  VerdictType,
  ScenarioKey,
  ScenarioResult,
} from "./types";
import { SCENARIO_MULTIPLIERS } from "./constants";

function calcPreEvent(inputs: CalculatorInputs): PreEventResult {
  const viewersFromOwned = inputs.ownedAudienceSize * inputs.ownedAttendanceRate;
  const viewersFromTalent = inputs.talentContribution;
  const organicViewersTotal = viewersFromOwned + viewersFromTalent;
  const paidViewersRequired = Math.max(
    0,
    inputs.targetLiveViewers - organicViewersTotal
  );
  const preEventSpend = paidViewersRequired * inputs.cplv;
  return {
    viewersFromOwned,
    viewersFromTalent,
    organicViewersTotal,
    paidViewersRequired,
    preEventSpend,
  };
}

function calcLiveEvent(inputs: CalculatorInputs): LiveEventResult {
  const liveOrders = inputs.targetLiveViewers * inputs.liveCVR;
  const ordersWithGWP = liveOrders * inputs.gwpUptake;
  const ordersWithoutGWP = liveOrders * (1 - inputs.gwpUptake);
  const revenueWithGWP = ordersWithGWP * inputs.gwpThresholdAOV;
  const revenueWithoutGWP = ordersWithoutGWP * inputs.standardAOV;
  const liveRevenue = revenueWithGWP + revenueWithoutGWP;
  const liveNonConverters = inputs.targetLiveViewers - liveOrders;
  return {
    liveOrders,
    ordersWithGWP,
    ordersWithoutGWP,
    revenueWithGWP,
    revenueWithoutGWP,
    liveRevenue,
    liveNonConverters,
  };
}

function calcPostEvent(
  inputs: CalculatorInputs,
  liveNonConverters: number
): PostEventResult {
  const retargetingPool = liveNonConverters + inputs.hypeVisitors;
  const totalImpressions = retargetingPool * inputs.frequencyCap;
  const postEventSpend = (totalImpressions / 1000) * inputs.retargetingCPM;
  const totalReplayConversions = retargetingPool * inputs.replayCVR;
  const organicReplayConversions = retargetingPool * inputs.organicReplayCVR;
  const incrementalConversions =
    totalReplayConversions - organicReplayConversions;
  const replayRevenue = totalReplayConversions * inputs.replayAOV;
  return {
    retargetingPool,
    totalImpressions,
    postEventSpend,
    totalReplayConversions,
    organicReplayConversions,
    incrementalConversions,
    replayRevenue,
  };
}

function calcPnL(
  inputs: CalculatorInputs,
  preEvent: PreEventResult,
  liveEvent: LiveEventResult,
  postEvent: PostEventResult
): PnLResult {
  const totalRevenue = liveEvent.liveRevenue + postEvent.replayRevenue;
  const totalOrders = liveEvent.liveOrders + postEvent.totalReplayConversions;
  const cogs = totalRevenue * inputs.productCostPercent;
  const variableCosts = totalOrders * inputs.variableCostPerOrder;
  const gwpCosts = liveEvent.ordersWithGWP * inputs.gwpLandedCost;
  const totalMediaSpend = preEvent.preEventSpend + postEvent.postEventSpend;
  const totalCosts =
    cogs +
    variableCosts +
    gwpCosts +
    totalMediaSpend +
    inputs.productionCosts;
  const grossProfit = totalRevenue - totalCosts;
  const profitMargin = totalRevenue > 0 ? grossProfit / totalRevenue : 0;
  return {
    totalRevenue,
    totalOrders,
    liveOrders: liveEvent.liveOrders,
    replayConversions: postEvent.totalReplayConversions,
    cogs,
    variableCosts,
    gwpCosts,
    totalMediaSpend,
    totalCosts,
    grossProfit,
    profitMargin,
  };
}

function getVerdict(profitMargin: number): VerdictType {
  if (profitMargin > 0.3) return "GO";
  if (profitMargin >= 0.1) return "CAUTION";
  return "NO-GO";
}

export function runCalculations(inputs: CalculatorInputs): CalculationResult {
  const preEvent = calcPreEvent(inputs);
  const liveEvent = calcLiveEvent(inputs);
  const postEvent = calcPostEvent(inputs, liveEvent.liveNonConverters);
  const pnl = calcPnL(inputs, preEvent, liveEvent, postEvent);
  const verdict = getVerdict(pnl.profitMargin);
  const mer = pnl.totalMediaSpend > 0 ? pnl.totalRevenue / pnl.totalMediaSpend : 0;
  const cpa =
    pnl.totalOrders > 0 ? pnl.totalMediaSpend / pnl.totalOrders : 0;
  return {
    preEvent,
    liveEvent,
    postEvent,
    pnl,
    verdict,
    mer,
    cpa,
  };
}

function applyScenarioMultipliers(
  inputs: CalculatorInputs,
  scenarioKey: ScenarioKey
): CalculatorInputs {
  const m = SCENARIO_MULTIPLIERS[scenarioKey];
  return {
    ...inputs,
    targetLiveViewers: inputs.targetLiveViewers * m.liveViewers,
    liveCVR: inputs.liveCVR * m.liveCVR,
    replayCVR: inputs.replayCVR * m.replayCVR,
    cplv: inputs.cplv * m.cplv,
    standardAOV: inputs.standardAOV * m.aov,
    gwpThresholdAOV: inputs.gwpThresholdAOV * m.aov,
    replayAOV: inputs.replayAOV * m.aov,
  };
}

const SCENARIO_LABELS: Record<ScenarioKey, string> = {
  downside: "Downside",
  base: "Base",
  upside: "Upside",
};

export function runScenarioCalculations(
  inputs: CalculatorInputs
): ScenarioResult[] {
  const keys: ScenarioKey[] = ["downside", "base", "upside"];
  return keys.map((key) => {
    const scaled = applyScenarioMultipliers(inputs, key);
    const result = runCalculations(scaled);
    return {
      key,
      label: SCENARIO_LABELS[key],
      totalRevenue: result.pnl.totalRevenue,
      grossProfit: result.pnl.grossProfit,
      profitMargin: result.pnl.profitMargin,
      verdict: result.verdict,
    };
  });
}
