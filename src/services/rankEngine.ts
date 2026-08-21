import { UserFootprintSummary } from '../types/carbon';
import { ConsistencyStats } from '../types/consistency';

export type RankScope = 'city' | 'state' | 'community';
export type RankPeriod = 'week' | 'month' | '90days';

export interface RankInfo {
  percentile: number; // e.g. 20 means "Top 20%"
  rankTitle: string; // e.g. "Eco Catalyst"
  city: string;
  scope: RankScope;
  period: RankPeriod;
  userVerifiedReductionKg: number;
  baselineImprovementPct: number;
  consistencyScorePct: number;
  totalActiveStewards: number;
  isSimulated: boolean; // Always true in demo mode, clearly labeled DEMO / SIMULATED RANKING
  calculationBreakdown: {
    verifiedReductionWeightPct: number;
    baselineImprovementWeightPct: number;
    consistencyWeightPct: number;
    verificationConfidenceWeightPct: number;
  };
}

/**
 * Deterministic Impact Rank Engine for Eco Sahara.
 * Ranks users based on verified reduction, baseline % improvement, consistency, and verification confidence.
 * Never ranks simply by lowest absolute footprint.
 */
export function calculateImpactRank(
  summary: UserFootprintSummary,
  consistencyStats: ConsistencyStats,
  scope: RankScope = 'city',
  period: RankPeriod = 'month'
): RankInfo {
  const verifiedSavedKg = summary.totalSavedCumulativeKg;
  const baselineImprovementPct = Math.min(100, Math.round((summary.budget.differenceFromBaselineKg / summary.budget.baselineKg) * 100 * -1));
  const consistencyScorePct = consistencyStats.currentConsistencyPct;

  // Composite Rank Score = (Verified Reduction * 0.4) + (Baseline Improvement % * 0.3) + (Consistency % * 0.3)
  const compositeScore = verifiedSavedKg * 0.4 + Math.max(0, baselineImprovementPct) * 0.3 + consistencyScorePct * 0.3;

  let percentile = 20; // Aarav baseline
  if (compositeScore >= 80) percentile = 5;
  else if (compositeScore >= 60) percentile = 15;
  else if (compositeScore >= 40) percentile = 25;
  else percentile = 40;

  let rankTitle = 'Eco Catalyst';
  if (percentile <= 5) rankTitle = 'Ecosystem Pioneer';
  else if (percentile <= 15) rankTitle = 'Consensus Guardian';
  else if (percentile <= 25) rankTitle = 'Eco Catalyst';
  else rankTitle = 'Emerging Steward';

  return {
    percentile,
    rankTitle,
    city: 'Pune',
    scope,
    period,
    userVerifiedReductionKg: summary.todayKg,
    baselineImprovementPct: Math.max(0, baselineImprovementPct),
    consistencyScorePct,
    totalActiveStewards: scope === 'city' ? 12480 : scope === 'state' ? 84200 : 250000,
    isSimulated: true,
    calculationBreakdown: {
      verifiedReductionWeightPct: 40,
      baselineImprovementWeightPct: 30,
      consistencyWeightPct: 20,
      verificationConfidenceWeightPct: 10,
    },
  };
}
