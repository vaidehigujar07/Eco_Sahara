export type UserRole = 'individual' | 'household_head' | 'community_lead';

export interface OnboardingAnswers {
  mode: 'individual' | 'family';
  householdSize: number;
  locationCity: string;
  commuteType?: string;
  primaryCommute?: string;
  dailyCommuteKm?: number;
  commuteDistanceKm?: number;
  commuteDaysPerWeek?: number;
  monthlyElectricityKwh?: number;
  homeElectricitySource?: string;
  primaryEnergySource?: string;
  acUsageHours?: number;
  acThermostatTemp?: number;
  dietaryPreference?: string;
  meatFrequencyPerWeek?: number;
  shoppingBehavior?: string;
  shoppingFrequency?: string;
  wasteSegregation?: string;
  digitalHoursPerDay?: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarId: string;
  avatarName: string;
  avatarSymbol: string;
  location: string;
  city: string;
  householdSize: number;
  isFamilyMode: boolean;
  onboarded: boolean;
  onboardingAnswers?: OnboardingAnswers;
  consistencyStreakDays: number;
  impactRankPercentile: number;
  personalTargetKg: number;
}
