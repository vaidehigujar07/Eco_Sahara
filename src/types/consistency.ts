import { CarbonCategory } from './carbon';

export type ConsistencyStatus =
  | 'no_data'
  | 'above_baseline'
  | 'near_baseline'
  | 'moderate_improvement'
  | 'strong_improvement'
  | 'excellent_verified';

export interface ConsistencyDay {
  date: string; // ISO date format YYYY-MM-DD
  dayOfWeek: string; // e.g. "Mon", "Tue"
  score: number; // 0 to 100
  status: ConsistencyStatus;
  footprintKg: number;
  targetKg: number;
  baselineKg: number;
  changeFromBaselineKg: number; // negative means footprint reduced
  actionsCompletedCount: number;
  verifiedActionsCount: number;
  confidence: 'High' | 'Medium' | 'Estimated';
  mainContributor: string;
  smallestImprovement: string;
  categoryBreakdown: Record<string, number>;
}

export interface ConsistencyStats {
  currentConsistencyPct: number;
  bestConsistencyPct: number;
  currentStreakDays: number;
  bestStreakDays: number;
  daysImprovingCount: number;
  verifiedActionDaysCount: number;
  totalDaysLogged: number;
}

export type ConsistencyTimeframe = '30d' | '90d' | '365d';

export type ConsistencyCategoryFilter =
  | 'all'
  | 'transportation'
  | 'energy'
  | 'food'
  | 'shopping'
  | 'waste'
  | 'water'
  | 'biodiversity';

export interface ConsistencyInsight {
  id: string;
  title: string;
  description: string;
  category: 'strength' | 'opportunity' | 'rhythm';
}
