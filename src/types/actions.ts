import { CarbonCategory } from './carbon';

export type ActionLifecycleState =
  | 'Suggested'
  | 'Started'
  | 'Completed'
  | 'Awaiting Verification'
  | 'Verified'
  | 'Recorded';

export type ImpactConfidenceLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export type VerificationType = 'photo' | 'receipt' | 'smart_meter' | 'location_checkin' | 'manual';

export interface VerificationSignal {
  id: string;
  signalType: 'self_report' | 'gps_location' | 'qr_code' | 'timestamp' | 'receipt_image' | 'smart_meter' | 'partner_api';
  isSimulated: boolean;
  timestamp: string;
  label: string;
  metadata?: Record<string, any>;
}

export interface AntiFraudCheckResult {
  isPassed: boolean;
  riskScore: number; // 0 to 100
  checksPerformed: {
    duplicateQr: boolean;
    qrExpired: boolean;
    duplicateEvent: boolean;
    impossibleTravel: boolean;
    frequencyLimitExceeded: boolean;
  };
  flaggedReason?: string;
}

export interface Action {
  id: string;
  title: string;
  category: CarbonCategory;
  description: string;
  estimatedImpactKg: number; // kg CO2e saved when completed
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  timeEstimate: string; // e.g. "5 mins", "Daily habit"
  whyRecommended?: string; // e.g. "Derived from your 40 km daily petrol car commute"
  verificationType: VerificationType;
  verificationInstructions: string;
  confidenceLevel: ImpactConfidenceLevel;
  lifecycleState: ActionLifecycleState;
  verifiedCount: number;
  featured: boolean;
  gardenRewardSpecies?: string;
}

export interface VerifiedUserAction {
  id: string;
  actionId: string;
  title: string;
  category: CarbonCategory;
  impactSavedKg: number;
  verifiedAt: string; // ISO date string
  verificationType: VerificationType;
  confidenceLevel: ImpactConfidenceLevel;
  signals: VerificationSignal[];
  antiFraudAudit: AntiFraudCheckResult;
  proofNote?: string;
  proofImageUrl?: string;
  status: 'verified' | 'pending';
}
