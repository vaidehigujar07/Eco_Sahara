import { UserProfile, OnboardingAnswers } from '../types/user';

export const DEMO_USER_PROFILE: UserProfile = {
  id: 'usr_aarav_sharma_01',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@ecosahara.app',
  avatarId: 'avatar_neem',
  avatarName: 'Sahyadri Neem',
  avatarSymbol: '🌿',
  location: 'Kothrud, Pune, Maharashtra',
  city: 'Pune',
  householdSize: 4,
  isFamilyMode: true,
  onboarded: true,
  consistencyStreakDays: 14,
  impactRankPercentile: 20, // Top 20%
  personalTargetKg: 30.0,
};

export const DEMO_ONBOARDING_ANSWERS: OnboardingAnswers = {
  mode: 'family',
  householdSize: 4,
  locationCity: 'Pune, Maharashtra',
  primaryCommute: 'car_petrol',
  commuteDistanceKm: 20,
  commuteDaysPerWeek: 5,
  homeElectricitySource: 'msedcl_grid',
  acUsageHours: 6,
  acThermostatTemp: 20,
  dietaryPreference: 'flexitarian',
  meatFrequencyPerWeek: 3,
  shoppingBehavior: 'regular',
  wasteSegregation: 'partial',
};
