export type GardenStage =
  | 'SEED'
  | 'SPROUT'
  | 'PLANTS'
  | 'TREES'
  | 'THRIVING_ECOSYSTEM'
  | 'FOREST';

export interface UnlockedElement {
  id: string;
  name: string;
  category: 'transportation' | 'energy' | 'food' | 'waste' | 'water' | 'biodiversity';
  mappedElement: string; // e.g. "Trees", "Solar PV Panels", "Crops", "Soil Microbes", "Restored Pond", "Butterflies"
  unlockedAtScore: number;
  count: number;
  isUnlocked: boolean;
  description: string;
}

export interface GardenGrowthLog {
  id: string;
  timestamp: string;
  scoreGained: number;
  cause: string; // e.g. "Verified Pune Metro commute reduced 3.4 kg CO2e"
  explanation: string; // e.g. "Your transport improvements helped grow 3 trees."
}

export interface PlantSpecies {
  id: string;
  name: string;
  botanicalName: string;
  category: 'flora' | 'shrub' | 'tree' | 'canopy' | 'fauna_habitat';
  description: string;
  unlockedAtLevel: number;
  co2AbsorptionCapacityKgPerYear: number;
  iconSvg: string;
  nativeRegion: string;
  isUnlocked: boolean;
}

export interface GardenState {
  level: number;
  stage: GardenStage;
  stageTitle: string; // e.g. "Thriving Ecosystem Sanctuary"
  growthScore: number; // 0 to 1000+
  nextStageScore: number;
  growthPct: number; // 0 to 100%
  totalSavedKg: number;
  biodiversityIndex: number; // 0 to 100%
  soilHealth: 'Arid' | 'Revitalized' | 'Nourished' | 'Rich Humus';
  waterRetentionPct: number;
  unlockedElements: UnlockedElement[];
  unlockedSpecies: PlantSpecies[];
  growthHistory: GardenGrowthLog[];
  recentGrowthNotification?: string;
  ecosystemMilestone?: string;
}
