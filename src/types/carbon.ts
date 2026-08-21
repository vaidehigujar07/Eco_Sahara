export type CarbonCategory = 'transportation' | 'energy' | 'food' | 'shopping' | 'waste' | 'digital';

export type CarbonDataState = 'ESTIMATED' | 'VERIFIED' | 'SIMULATED';

export interface CarbonCalculationDetail {
  valueKg: number;
  category: CarbonCategory;
  input: string; // e.g. "40 km petrol car drive"
  emissionFactor: number; // e.g. 0.192
  unit: string; // e.g. "km"
  assumption: string; // e.g. "12 km/L petrol car baseline"
  source: string; // e.g. "DEFRA 2023 / CEA India Grid"
  confidence: 'High' | 'Medium' | 'Estimated';
  dataState: CarbonDataState;
}

export interface SectorFootprint {
  category: CarbonCategory;
  label: string;
  amountKg: number; // kg CO2e per day
  percentage: number;
  color: string;
  iconName: string;
  primaryContributor: string;
  calculationDetail?: CarbonCalculationDetail;
}

export interface CarbonBudget {
  currentKg: number;
  targetKg: number;
  remainingKg: number;
  baselineKg: number; // User's unoptimized initial baseline
  differenceFromBaselineKg: number; // e.g. -4.8 kg (improvement)
  isUnderBudget: boolean;
}

export interface CarbonLeak {
  id: string;
  category: CarbonCategory;
  title: string;
  whatIsHappening: string;
  whyItMatters: string;
  wastedKgPerDay: number;
  potentialAnnualSavingsKg: number;
  severity: 'high' | 'medium' | 'low';
  frequency: string; // e.g. "Daily commute"
  smallestRealisticImprovement: string; // e.g. "Switch 2 days/week to Pune Metro"
  potentialReductionKg: number;
  confidence: 'High' | 'Medium' | 'Estimated';
  remedyActionId: string;
}

export interface EmissionFactor {
  id: string;
  name: string;
  category: CarbonCategory;
  unit: string;
  factorKgCO2ePerUnit: number;
  source: string;
  confidence: 'High' | 'Medium' | 'Estimated';
  region: string;
}

export interface UserFootprintSummary {
  todayKg: number;
  personalTargetKg: number;
  remainingCapacityKg: number;
  carbonSavedTodayKg: number;
  totalSavedCumulativeKg: number;
  budget: CarbonBudget;
  sectors: SectorFootprint[];
  biggestContributor: SectorFootprint;
  biggestOpportunity: CarbonLeak;
  overallConfidence: 'High' | 'Medium' | 'Estimated';
  dataState: CarbonDataState;
  assumptions: string[];
}
