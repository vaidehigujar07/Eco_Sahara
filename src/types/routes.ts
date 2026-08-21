export type TransportMode = 'petrol_car' | 'ev_car' | 'electric_auto' | 'metro' | 'bus' | 'cycle' | 'walking';

export interface RouteOption {
  mode: TransportMode;
  modeLabel: string;
  distanceKm: number;
  durationMins: number;
  carbonEmittedKg: number;
  costInr: number;
  caloriesBurned?: number;
  isRecommended: boolean;
  carbonSavedVsBaselineKg: number;
  badge?: string;
  leakWarning?: string;
}

export interface EcoRouteQuery {
  origin: string;
  destination: string;
  distanceKm: number;
  options: RouteOption[];
}
