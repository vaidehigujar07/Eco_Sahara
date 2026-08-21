import { RouteOption, TransportMode } from '../types/routes';

export interface RouteSearchQuery {
  origin: string;
  destination: string;
  distanceKm?: number;
}

export interface RouteSearchResult {
  query: RouteSearchQuery;
  isSimulatedProvider: boolean; // Always true in demo mode, clearly labeled DEMO / SIMULATED ROUTE
  providerName: string; // e.g. "EcoSahara Route Abstraction (Mock Google Maps API Adapter)"
  lowestCarbonRoute: RouteOption;
  balancedRoute: RouteOption;
  fastestRoute: RouteOption;
  allRoutes: RouteOption[];
}

export type CarbonLensColor = 'green' | 'yellow' | 'orange' | 'red';

export function getCarbonLensClassification(carbonKg: number): {
  color: CarbonLensColor;
  label: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
} {
  if (carbonKg < 1.0) {
    return {
      color: 'green',
      label: 'Lower Carbon',
      bgClass: 'bg-emerald-50',
      borderClass: 'border-emerald-300',
      textClass: 'text-emerald-800',
    };
  } else if (carbonKg <= 2.5) {
    return {
      color: 'yellow',
      label: 'Moderate Carbon',
      bgClass: 'bg-amber-50',
      borderClass: 'border-amber-300',
      textClass: 'text-amber-800',
    };
  } else if (carbonKg <= 4.5) {
    return {
      color: 'orange',
      label: 'Higher Carbon',
      bgClass: 'bg-orange-50',
      borderClass: 'border-orange-300',
      textClass: 'text-orange-900',
    };
  } else {
    return {
      color: 'red',
      label: 'Very High Carbon',
      bgClass: 'bg-red-50',
      borderClass: 'border-red-300',
      textClass: 'text-red-900',
    };
  }
}

export function searchEcoRoutes(query: RouteSearchQuery): RouteSearchResult {
  const dist = query.distanceKm || 18.5;

  const baselineSoloCarKg = Number((dist * 0.192).toFixed(2)); // Petrol car

  const options: RouteOption[] = [
    {
      mode: 'metro',
      modeLabel: 'Pune Metro (Line 2 Transit)',
      distanceKm: dist,
      durationMins: 32,
      carbonEmittedKg: Number((dist * 0.028).toFixed(2)),
      costInr: 35,
      isRecommended: true,
      carbonSavedVsBaselineKg: Number((baselineSoloCarKg - dist * 0.028).toFixed(2)),
      badge: 'LOWEST CARBON',
    },
    {
      mode: 'electric_auto',
      modeLabel: 'Shared Electric Auto (E-Rickshaw)',
      distanceKm: dist,
      durationMins: 38,
      carbonEmittedKg: Number((dist * 0.071).toFixed(2)),
      costInr: 110,
      isRecommended: false,
      carbonSavedVsBaselineKg: Number((baselineSoloCarKg - dist * 0.071).toFixed(2)),
      badge: 'BALANCED',
    },
    {
      mode: 'petrol_car',
      modeLabel: 'Solo Petrol Car (Express Highway)',
      distanceKm: dist,
      durationMins: 28,
      carbonEmittedKg: baselineSoloCarKg,
      costInr: 290,
      isRecommended: false,
      carbonSavedVsBaselineKg: 0.0,
      badge: 'FASTEST',
      leakWarning: 'Leaks carbon in peak Pune city congestion',
    },
    {
      mode: 'cycle',
      modeLabel: 'Bicycle / E-Bike Corridor',
      distanceKm: dist,
      durationMins: 55,
      carbonEmittedKg: 0.0,
      costInr: 0,
      caloriesBurned: 420,
      isRecommended: false,
      carbonSavedVsBaselineKg: baselineSoloCarKg,
      badge: 'ZERO EMISSION',
    },
  ];

  return {
    query,
    isSimulatedProvider: true,
    providerName: 'EcoSahara Route Abstraction (Mock Google Maps API Adapter)',
    lowestCarbonRoute: options[0],
    balancedRoute: options[1],
    fastestRoute: options[2],
    allRoutes: options,
  };
}
