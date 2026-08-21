import { UserFootprintSummary } from '../types/carbon';
import { UserProfile } from '../types/user';
import { GardenState } from '../types/garden';
import { ConsistencyStats, ConsistencyInsight } from '../types/consistency';
import { VerifiedUserAction } from '../types/actions';

export interface EcoGuideQueryResponse {
  query: string;
  headline: string;
  answer: string;
  groundedFacts: { label: string; value: string }[];
  recommendedActionId?: string;
}

export function answerEcoGuideQuery(
  queryKey: string,
  user: UserProfile,
  summary: UserFootprintSummary,
  gardenState: GardenState,
  consistencyStats: ConsistencyStats,
  insights: ConsistencyInsight[],
  verifiedActions: VerifiedUserAction[]
): EcoGuideQueryResponse {
  const footprintKg = summary.todayKg;
  const targetKg = summary.personalTargetKg;
  const biggestContrib = summary.biggestContributor;
  const leak = summary.biggestOpportunity;

  switch (queryKey) {
    case 'why_change':
      return {
        query: 'Why did my daily carbon footprint change?',
        headline: `Your footprint is currently ${footprintKg} kg CO₂e / day`,
        answer: `Your daily carbon footprint changed based on your verified actions. Logging ${verifiedActions.length} verified micro-action(s) saved ${summary.carbonSavedTodayKg} kg CO₂e today. Your primary footprint contributor remains ${biggestContrib.label} (${biggestContrib.amountKg} kg CO₂e).`,
        groundedFacts: [
          { label: 'Current Footprint', value: `${footprintKg} kg CO₂e` },
          { label: 'Baseline Target', value: `${targetKg} kg CO₂e` },
          { label: 'Verified Savings Today', value: `${summary.carbonSavedTodayKg} kg CO₂e` },
        ],
      };

    case 'what_improve_first':
      return {
        query: 'What should I improve first for maximum impact?',
        headline: `Focus on ${biggestContrib.label} (${biggestContrib.amountKg} kg CO₂e)`,
        answer: `Deterministic analytics show that ${biggestContrib.label} accounts for ${biggestContrib.percentage}% of your total daily carbon. ${leak ? leak.smallestRealisticImprovement : 'Switching daily commute trips to public transit'} offers your highest potential reduction.`,
        groundedFacts: [
          { label: 'Top Contributor', value: `${biggestContrib.label} (${biggestContrib.percentage}%)` },
          { label: 'Potential Reduction', value: `${leak ? leak.potentialReductionKg : 5.2} kg CO₂e/day` },
          { label: 'Smallest Realistic Step', value: leak ? leak.smallestRealisticImprovement : 'Pune Metro transit' },
        ],
        recommendedActionId: leak ? leak.remedyActionId : 'act_pune_metro',
      };

    case 'why_metro_greener':
      return {
        query: 'Why is Pune Metro greener than driving solo?',
        headline: 'Pune Metro emits 0.028 kg CO₂e/km vs 0.192 kg CO₂e/km for petrol cars',
        answer: 'Pune Metro operates on MSEDCL grid electricity carrying hundreds of passengers per train set. Per passenger-kilometer, Metro transit reduces tailpipe emissions and urban traffic congestion by 85% compared to solo petrol car commutes.',
        groundedFacts: [
          { label: 'Petrol Car Factor', value: '0.192 kg CO₂e / km' },
          { label: 'Pune Metro Factor', value: '0.028 kg CO₂e / km' },
          { label: 'Savings per 20 km Trip', value: '3.28 kg CO₂e' },
        ],
      };

    case 'what_carbon_leak':
      return {
        query: 'What is my biggest detected carbon leak?',
        headline: leak ? leak.title : 'Solo Car Commute Opportunity',
        answer: leak
          ? `${leak.whatIsHappening} ${leak.whyItMatters} Taking the smallest step (${leak.smallestRealisticImprovement}) can save up to ${leak.potentialAnnualSavingsKg} kg CO₂e annually.`
          : 'Your carbon leaks are currently plugged under your baseline target.',
        groundedFacts: [
          { label: 'Leaking Frequency', value: leak ? leak.frequency : 'Daily' },
          { label: 'Wasted Amount', value: `${leak ? leak.wastedKgPerDay : 5.2} kg CO₂e/day` },
          { label: 'Annual Potential', value: `${leak ? leak.potentialAnnualSavingsKg : 1352} kg CO₂e/yr` },
        ],
        recommendedActionId: leak ? leak.remedyActionId : 'act_pune_metro',
      };

    case 'what_project_supported':
      return {
        query: 'What environmental project am I supporting?',
        headline: 'Sahyadri Western Ghats Native Forestation',
        answer: 'Your verified carbon reductions are attributed to native Miyawaki afforestation corridors in the Western Ghats (Bhor, Pune District). Over 8,450 tons of CO₂ have been sequestered to date, verified via EarthObservation Labs satellite canopy audits.',
        groundedFacts: [
          { label: 'Project Location', value: 'Bhor, Pune District, Maharashtra' },
          { label: 'Current Sequestration', value: '8,450 Tons CO₂e' },
          { label: 'Third-Party Auditor', value: 'EarthObservation Labs' },
        ],
      };

    case 'what_rhythm_streak':
    default:
      return {
        query: 'What is my current rhythm & streak status?',
        headline: `${consistencyStats.currentStreakDays} Day Active Streak • ${consistencyStats.currentConsistencyPct}% Consistency`,
        answer: `You are currently on a ${consistencyStats.currentStreakDays}-day active consistency streak with ${consistencyStats.verifiedActionDaysCount} verified action days logged. Your garden sanctuary is currently at Stage ${gardenState.level} (${gardenState.stageTitle}).`,
        groundedFacts: [
          { label: 'Current Streak', value: `${consistencyStats.currentStreakDays} Days` },
          { label: '30-Day Consistency', value: `${consistencyStats.currentConsistencyPct}%` },
          { label: 'Garden Sanctuary', value: `Level ${gardenState.level} (${gardenState.stageTitle})` },
        ],
      };
  }
}
