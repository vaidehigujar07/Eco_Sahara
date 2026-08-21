import { CarbonCategory } from './carbon';

export interface WhatIfScenario {
  id: string;
  category: CarbonCategory;
  title: string;
  description: string;
  baselineChoice: string; // e.g. "Drive Petrol Car Solo (18 km)"
  proposedChoice: string; // e.g. "Commute via Pune Metro"
  baselineKgPerTrip: number;
  proposedKgPerTrip: number;
  savingsKgPerTrip: number;
  defaultFrequencyPerWeek: number;
  weeklySavingsKg: number;
  monthlySavingsKg: number;
  annualSavingsKg: number;
  formula: string;
  assumptions: string[];
  source: string;
  confidence: 'High' | 'Medium' | 'Estimated';
}
