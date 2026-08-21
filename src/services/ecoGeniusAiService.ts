import { UserFootprintSummary } from '../types/carbon';
import { UserProfile } from '../types/user';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ecogenius';
  text: string;
  timestamp: string;
  citedFacts?: { label: string; value: string }[];
}

export function generateEcoGeniusResponse(
  userQuery: string,
  user: UserProfile,
  summary: UserFootprintSummary
): ChatMessage {
  const queryLower = userQuery.toLowerCase();
  let responseText = '';
  let citedFacts: { label: string; value: string }[] | undefined = undefined;

  if (queryLower.includes('footprint') || queryLower.includes('calculate') || queryLower.includes('how much')) {
    responseText = `Hello ${user.name}! Your current daily footprint is ${summary.todayKg} kg CO₂e against your target limit of ${summary.personalTargetKg} kg CO₂e. Your top contributor is ${summary.biggestContributor.label} (${summary.biggestContributor.amountKg} kg CO₂e). Logging verified actions saved ${summary.carbonSavedTodayKg} kg CO₂e today!`;
    citedFacts = [
      { label: 'Current Daily Footprint', value: `${summary.todayKg} kg CO₂e` },
      { label: 'Baseline Target Limit', value: `${summary.personalTargetKg} kg CO₂e` },
      { label: 'Top Contributor', value: `${summary.biggestContributor.label}` },
    ];
  } else if (queryLower.includes('metro') || queryLower.includes('car') || queryLower.includes('transit') || queryLower.includes('commute')) {
    responseText = `Commuting via Pune Metro emits only 0.028 kg CO₂e/km compared to 0.192 kg CO₂e/km for solo petrol cars. Switching a 20 km roundtrip commute saves 3.28 kg CO₂e per trip—reducing urban traffic congestion and Western Ghats air pollution.`;
    citedFacts = [
      { label: 'Petrol Car Factor', value: '0.192 kg CO₂e / km' },
      { label: 'Pune Metro Factor', value: '0.028 kg CO₂e / km' },
      { label: 'Savings per 20km Trip', value: '3.28 kg CO₂e' },
    ];
  } else if (queryLower.includes('ac') || queryLower.includes('temperature') || queryLower.includes('electricity') || queryLower.includes('energy')) {
    responseText = `MSEDCL electricity grid in Maharashtra has a carbon intensity of ~0.71 kg CO₂e/kWh. Setting your AC thermostat to 24°C instead of 18°C reduces compressor power consumption by 24%, saving ~2.1 kg CO₂e per 8-hour cooling cycle.`;
    citedFacts = [
      { label: 'CEA Grid Factor', value: '0.71 kg CO₂e / kWh' },
      { label: 'Thermostat 24°C Savings', value: '2.1 kg CO₂e / night' },
    ];
  } else if (queryLower.includes('certificate') || queryLower.includes('retired') || queryLower.includes('verify')) {
    responseText = `Eco Sahara generates third-party verifiable Carbon Retirement Certificates. You have saved a cumulative ${summary.totalSavedCumulativeKg} kg CO₂e (${(summary.totalSavedCumulativeKg / 1000).toFixed(3)} Tonnes retired), equivalent to growing ${Math.round(summary.totalSavedCumulativeKg / 22.5)} native Neem trees for 1 full year! You can view and download your official certificate with QR code in the My Impact section.`;
    citedFacts = [
      { label: 'Cumulative Saved', value: `${summary.totalSavedCumulativeKg} kg CO₂e` },
      { label: 'Tonnes Retired', value: `${(summary.totalSavedCumulativeKg / 1000).toFixed(3)} T` },
      { label: 'Trees Equivalent', value: `${Math.round(summary.totalSavedCumulativeKg / 22.5)} Trees` },
    ];
  } else if (queryLower.includes('garden') || queryLower.includes('streak') || queryLower.includes('rank')) {
    responseText = `You are currently on a ${user.consistencyStreakDays}-day green streak! Your digital ecosystem is at Level 3 (Nourished Canopy). In Pune, you are ranked in the Top ${user.impactRankPercentile}% for verified carbon reduction. Keep logging daily micro-actions to climb the leaderboard!`;
    citedFacts = [
      { label: 'Green Streak', value: `${user.consistencyStreakDays} Days` },
      { label: 'Pune City Rank', value: `Top ${user.impactRankPercentile}%` },
    ];
  } else {
    responseText = `EcoGenius AI Climate Assistant: I can help you understand climate solutions, emission factors (IPCC/DEFRA/CEA Grid), Pune transit routes, household solar subsidies, or your personal carbon story. Feel free to ask anything about carbon footprint or environmental conservation!`;
    citedFacts = [
      { label: 'Knowledge Base', value: 'IPCC 2023 & CEA India Grid Standards' },
      { label: 'User Location', value: `${user.city}, Maharashtra` },
    ];
  }

  return {
    id: `msg_${Date.now()}`,
    sender: 'ecogenius',
    text: responseText,
    timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    citedFacts,
  };
}
