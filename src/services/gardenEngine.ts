import {
  GardenState,
  GardenStage,
  UnlockedElement,
  GardenGrowthLog,
  PlantSpecies,
} from '../types/garden';
import { VerifiedUserAction } from '../types/actions';
import { UserFootprintSummary } from '../types/carbon';

/**
 * Deterministic Garden Growth & Isometric Ecosystem Engine.
 * Progression is driven purely by verified carbon reductions and consistency.
 */

export const INITIAL_UNLOCKED_ELEMENTS: UnlockedElement[] = [
  {
    id: 'elem_trees',
    name: 'Native Canopy Trees',
    category: 'transportation',
    mappedElement: 'Neem & Teak Trees',
    unlockedAtScore: 50,
    count: 3,
    isUnlocked: true,
    description: 'Unlocked through verified transport footprint reductions (Pune Metro commutes).',
  },
  {
    id: 'elem_crops',
    name: 'Flora & Crops',
    category: 'food',
    mappedElement: 'Wildflower Patch & Crops',
    unlockedAtScore: 100,
    count: 6,
    isUnlocked: true,
    description: 'Unlocked through plant-based local dietary choices.',
  },
  {
    id: 'elem_solar',
    name: 'Solar Rays & Clean Energy',
    category: 'energy',
    mappedElement: 'Atmospheric Solar Clearness',
    unlockedAtScore: 150,
    count: 1,
    isUnlocked: true,
    description: 'Unlocked through HVAC thermostat 24°C efficiency and energy conservation.',
  },
  {
    id: 'elem_soil',
    name: 'Rich Soil Humus',
    category: 'waste',
    mappedElement: 'Composted Humus Soil',
    unlockedAtScore: 200,
    count: 4,
    isUnlocked: true,
    description: 'Unlocked through home composting organic wet waste.',
  },
  {
    id: 'elem_water',
    name: 'Oasis Wetland Pond',
    category: 'water',
    mappedElement: 'Restored Water Basin',
    unlockedAtScore: 300,
    count: 1,
    isUnlocked: true,
    description: 'Unlocked through rainwater harvesting and water retention actions.',
  },
  {
    id: 'elem_biodiversity',
    name: 'Birds & Butterflies',
    category: 'biodiversity',
    mappedElement: 'Monsoonal Pollinators',
    unlockedAtScore: 400,
    count: 8,
    isUnlocked: false,
    description: 'Unlocks when overall ecosystem sanctuary reaches Stage 5.',
  },
];

export function computeGardenState(
  summary: UserFootprintSummary,
  verifiedActions: VerifiedUserAction[],
  consistencyStreakDays: number,
  previousState?: GardenState
): GardenState {
  const verifiedSavedKg = summary.totalSavedCumulativeKg;
  const verifiedCount = verifiedActions.length;

  // Deterministic Growth Score formula
  // Score = (Cumulative Saved kg * 2) + (Verified Actions * 15) + (Streak * 5)
  const growthScore = Math.round(verifiedSavedKg * 2 + verifiedCount * 15 + consistencyStreakDays * 5);

  let stage: GardenStage = 'SEED';
  let stageTitle = 'Stage 1: Seed Awakening';
  let nextStageScore = 100;
  let level = 1;
  let soilHealth: 'Arid' | 'Revitalized' | 'Nourished' | 'Rich Humus' = 'Arid';

  if (growthScore < 100) {
    stage = 'SEED';
    stageTitle = 'Stage 1: Seed Awakening';
    nextStageScore = 100;
    level = 1;
    soilHealth = 'Arid';
  } else if (growthScore < 250) {
    stage = 'SPROUT';
    stageTitle = 'Stage 2: Pioneer Sprouts';
    nextStageScore = 250;
    level = 2;
    soilHealth = 'Revitalized';
  } else if (growthScore < 450) {
    stage = 'PLANTS';
    stageTitle = 'Stage 3: Flourishing Plant Beds';
    nextStageScore = 450;
    level = 3;
    soilHealth = 'Nourished';
  } else if (growthScore < 700) {
    stage = 'TREES';
    stageTitle = 'Stage 4: Native Tree Canopy';
    nextStageScore = 700;
    level = 4;
    soilHealth = 'Nourished';
  } else if (growthScore < 1000) {
    stage = 'THRIVING_ECOSYSTEM';
    stageTitle = 'Stage 5: Thriving Oasis Sanctuary';
    nextStageScore = 1000;
    level = 5;
    soilHealth = 'Rich Humus';
  } else {
    stage = 'FOREST';
    stageTitle = 'Stage 6: Sahyadri Biosphere Forest';
    nextStageScore = 1500;
    level = 6;
    soilHealth = 'Rich Humus';
  }

  const prevScore = stage === 'SEED' ? 0 : stage === 'SPROUT' ? 100 : stage === 'PLANTS' ? 250 : stage === 'TREES' ? 450 : stage === 'THRIVING_ECOSYSTEM' ? 700 : 1000;
  const growthPct = Math.min(100, Math.round(((growthScore - prevScore) / (nextStageScore - prevScore)) * 100));

  // Compute unlocked elements
  const unlockedElements = INITIAL_UNLOCKED_ELEMENTS.map(elem => {
    const isUnlocked = growthScore >= elem.unlockedAtScore;
    let count = elem.count;
    if (elem.category === 'transportation') {
      const transSaved = summary.sectors.find(s => s.category === 'transportation')?.amountKg || 0;
      count = Math.max(1, Math.floor(transSaved * 0.8));
    }
    return { ...elem, isUnlocked, count };
  });

  const biodiversityIndex = Math.min(96, Math.round(50 + level * 7 + verifiedCount * 2));
  const waterRetentionPct = Math.min(92, Math.round(45 + level * 8));

  const history: GardenGrowthLog[] = previousState?.growthHistory || [
    {
      id: 'log_01',
      timestamp: '2026-08-21 08:30 AM',
      scoreGained: 45,
      cause: 'Verified Pune Metro Commute',
      explanation: 'Your transport improvements helped grow 3 native canopy trees.',
    },
    {
      id: 'log_02',
      timestamp: '2026-08-20 10:15 PM',
      scoreGained: 30,
      cause: 'AC Thermostat 24°C Optimization',
      explanation: 'Your energy consistency enhanced solar clearness and soil moisture retention.',
    },
  ];

  return {
    level,
    stage,
    stageTitle,
    growthScore,
    nextStageScore,
    growthPct,
    totalSavedKg: verifiedSavedKg,
    biodiversityIndex,
    soilHealth,
    waterRetentionPct,
    unlockedElements,
    unlockedSpecies: previousState?.unlockedSpecies || [],
    growthHistory: history,
    recentGrowthNotification: previousState?.recentGrowthNotification,
    ecosystemMilestone: 'Oasis Canopy Thriving in Pune Microclimate',
  };
}
