export interface ImpactLedgerItem {
  id: string;
  timestamp: string;
  actionTitle: string;
  category: string;
  co2SavedKg: number;
  verificationMethod: string;
  projectAttributed: string;
  certificateHash: string;
}

export interface SupportedProject {
  id: string;
  title: string;
  location: string;
  category: 'forestation' | 'renewable_energy' | 'water_restoration' | 'soil_regeneration';
  description: string;
  targetCo2ReductionTons: number;
  currentCo2ReductionTons: number;
  imageUrl: string;
  partnerOrg: string;
  verificationAudit: string;
}

export interface ImpactRankInfo {
  city: string;
  percentile: number; // e.g. 20 means "Top 20% in Pune"
  userMonthlySavedKg: number;
  cityAverageMonthlyKg: number;
  activeUsersInCity: number;
  communityTier: 'Eco Pioneer' | 'Consensus Guardian' | 'Active Catalyst' | 'Emerging Steward';
}

export interface GovtScheme {
  id: string;
  title: string;
  provider: string;
  region: string;
  category: 'energy' | 'transport' | 'water' | 'agriculture';
  maxBenefitInr: number;
  subsidyPercentage: number;
  description: string;
  eligibilityCriteria: string[];
  officialPortalUrl: string;
  matchScorePct: number;
}
