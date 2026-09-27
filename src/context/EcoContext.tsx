import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, OnboardingAnswers } from '../types/user';
import { UserFootprintSummary } from '../types/carbon';
import { VerifiedUserAction, Action } from '../types/actions';
import { GardenState } from '../types/garden';
import { ImpactLedgerItem } from '../types/impact';
import { ConsistencyDay, ConsistencyStats, ConsistencyInsight } from '../types/consistency';
import { DEMO_USER_PROFILE, DEMO_ONBOARDING_ANSWERS } from '../data/demoUser';
import { calculateOnboardingFootprint, recalculateWithVerifiedActions } from '../services/carbonEngine';
import { generateHistoricalConsistency } from '../services/consistencyEngine';
import { computeGardenState } from '../services/gardenEngine';
import { evaluateVerificationSignals } from '../services/verificationEngine';
import {
  UserLocation,
  DEFAULT_LOCATION,
  getCurrentGpsLocation,
  searchRealLocations,
} from '../services/locationService';

export type PageView =
  | 'landing'
  | 'onboarding'
  | 'dashboard'
  | 'footprint'
  | 'ecoroute'
  | 'whatif'
  | 'actions'
  | 'garden'
  | 'consistency'
  | 'impact'
  | 'family'
  | 'schemes'
  | 'privacy';

interface EcoContextType {
  user: UserProfile;
  summary: UserFootprintSummary;
  verifiedActions: VerifiedUserAction[];
  gardenState: GardenState;
  consistencyDays: ConsistencyDay[];
  consistencyStats: ConsistencyStats;
  consistencyInsights: ConsistencyInsight[];
  impactLedger: ImpactLedgerItem[];
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  // Real Location & Context State
  currentLocation: UserLocation;
  setLocation: (location: UserLocation) => void;
  useGpsLocation: () => Promise<void>;
  searchLocations: (query: string) => Promise<UserLocation[]>;
  locationError: string | null;
  isLocationLoading: boolean;
  isLocationModalOpen: boolean;
  openLocationModal: () => void;
  closeLocationModal: () => void;
  // Assistants & Modals
  isEcoGuideOpen: boolean;
  openEcoGuide: () => void;
  closeEcoGuide: () => void;
  isEcoGeniusChatOpen: boolean;
  openEcoGeniusChat: () => void;
  closeEcoGeniusChat: () => void;
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  clearToast: () => void;
  verifyAction: (action: Action, proofNote?: string, proofImageUrl?: string) => void;
  completeOnboarding: (answers: OnboardingAnswers) => void;
  updateUserProfile: (profileData: Partial<UserProfile>) => void;
  resetDemoData: () => void;
  toggleFamilyMode: () => void;
}

const INITIAL_VERIFIED_ACTIONS: VerifiedUserAction[] = [
  {
    id: 'ver_01',
    actionId: 'act_pune_metro',
    title: 'Commute via Metro / Public Transit',
    category: 'transportation',
    impactSavedKg: 3.4,
    verifiedAt: '2026-08-21T08:30:00Z',
    verificationType: 'receipt',
    confidenceLevel: 'HIGH',
    signals: [
      {
        id: 'sig_01',
        signalType: 'receipt_image',
        isSimulated: true,
        timestamp: '2026-08-21T08:30:00Z',
        label: 'Pune Metro Ticket QR Code (DEMO SIMULATED)',
      },
    ],
    antiFraudAudit: {
      isPassed: true,
      riskScore: 4,
      checksPerformed: {
        duplicateQr: false,
        qrExpired: false,
        duplicateEvent: false,
        impossibleTravel: false,
        frequencyLimitExceeded: false,
      },
    },
    proofNote: 'Scanned Pune Metro Vanaz to Ramwadi QR ticket',
    status: 'verified',
  },
  {
    id: 'ver_02',
    actionId: 'act_ac_temperature',
    title: 'Set AC Thermostat to 24°C',
    category: 'energy',
    impactSavedKg: 1.4,
    verifiedAt: '2026-08-20T22:15:00Z',
    verificationType: 'photo',
    confidenceLevel: 'HIGH',
    signals: [
      {
        id: 'sig_02',
        signalType: 'receipt_image',
        isSimulated: true,
        timestamp: '2026-08-20T22:15:00Z',
        label: 'Thermostat Display Photo (DEMO SIMULATED)',
      },
    ],
    antiFraudAudit: {
      isPassed: true,
      riskScore: 4,
      checksPerformed: {
        duplicateQr: false,
        qrExpired: false,
        duplicateEvent: false,
        impossibleTravel: false,
        frequencyLimitExceeded: false,
      },
    },
    proofNote: 'Bedroom smart thermostat photo verified 24°C',
    status: 'verified',
  },
];

const INITIAL_IMPACT_LEDGER: ImpactLedgerItem[] = [
  {
    id: 'led_9901',
    timestamp: '2026-08-21 08:30 AM',
    actionTitle: 'Pune Metro Transit Commute',
    category: 'TRANSPORTATION',
    co2SavedKg: 3.4,
    verificationMethod: 'Receipt Ticket Scan',
    projectAttributed: 'Sahyadri Western Ghats Native Forestation',
    certificateHash: '0x8f2a...c41e',
  },
  {
    id: 'led_9902',
    timestamp: '2026-08-20 10:15 PM',
    actionTitle: 'AC Thermostat 24°C Optimization',
    category: 'ENERGY',
    co2SavedKg: 1.4,
    verificationMethod: 'Photo AI Verification',
    projectAttributed: 'Deccan Solar Micro-Grid',
    certificateHash: '0x3d7b...990f',
  },
];

const EcoContext = createContext<EcoContextType | undefined>(undefined);

export const EcoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageView>('dashboard');
  const [isEcoGuideOpen, setIsEcoGuideOpen] = useState(false);
  const [isEcoGeniusChatOpen, setIsEcoGeniusChatOpen] = useState(false);

  // Real Central Location State & Persistence
  const [currentLocation, setCurrentLocationState] = useState<UserLocation>(() => {
    const saved = localStorage.getItem('ecosahara_location');
    return saved ? JSON.parse(saved) : DEFAULT_LOCATION;
  });

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isLocationLoading, setIsLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('ecosahara_user');
    return saved ? JSON.parse(saved) : DEMO_USER_PROFILE;
  });

  const [onboardingAnswers, setOnboardingAnswers] = useState<OnboardingAnswers>(() => {
    return user.onboardingAnswers || DEMO_ONBOARDING_ANSWERS;
  });

  const [verifiedActions, setVerifiedActions] = useState<VerifiedUserAction[]>(() => {
    const saved = localStorage.getItem('ecosahara_actions');
    return saved ? JSON.parse(saved) : INITIAL_VERIFIED_ACTIONS;
  });

  const [impactLedger, setImpactLedger] = useState<ImpactLedgerItem[]>(() => {
    const saved = localStorage.getItem('ecosahara_ledger');
    return saved ? JSON.parse(saved) : INITIAL_IMPACT_LEDGER;
  });

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  const baseSummary = calculateOnboardingFootprint(onboardingAnswers);
  const summary = recalculateWithVerifiedActions(baseSummary, verifiedActions);

  const { days: consistencyDays, stats: consistencyStats, insights: consistencyInsights } = generateHistoricalConsistency(
    365,
    verifiedActions,
    23.2,
    summary.personalTargetKg
  );

  const gardenState = computeGardenState(summary, verifiedActions, user.consistencyStreakDays);

  // Persist Location to localStorage and sync user state
  useEffect(() => {
    localStorage.setItem('ecosahara_location', JSON.stringify(currentLocation));
    setUser(prev => ({
      ...prev,
      city: currentLocation.city,
      location: currentLocation.formattedAddress,
    }));
  }, [currentLocation]);

  useEffect(() => {
    localStorage.setItem('ecosahara_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('ecosahara_actions', JSON.stringify(verifiedActions));
  }, [verifiedActions]);

  useEffect(() => {
    localStorage.setItem('ecosahara_ledger', JSON.stringify(impactLedger));
  }, [impactLedger]);

  const setLocation = (loc: UserLocation) => {
    setCurrentLocationState(loc);
    setLocationError(null);
    showToast(`Location updated to ${loc.formattedAddress}`, 'success');
  };

  const useGpsLocation = async () => {
    setIsLocationLoading(true);
    setLocationError(null);
    try {
      const gpsLoc = await getCurrentGpsLocation();
      setLocation(gpsLoc);
    } catch (err: any) {
      const errorMsg = err.message || 'GPS location permission denied.';
      setLocationError(errorMsg);
      showToast(errorMsg, 'error');
      throw err;
    } finally {
      setIsLocationLoading(false);
    }
  };

  const searchLocations = (query: string) => {
    return searchRealLocations(query);
  };

  const openLocationModal = () => setIsLocationModalOpen(true);
  const closeLocationModal = () => setIsLocationModalOpen(false);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const clearToast = () => setToast(null);

  const openEcoGuide = () => setIsEcoGuideOpen(true);
  const closeEcoGuide = () => setIsEcoGuideOpen(false);

  const openEcoGeniusChat = () => setIsEcoGeniusChatOpen(true);
  const closeEcoGeniusChat = () => setIsEcoGeniusChatOpen(false);

  const updateUserProfile = (profileData: Partial<UserProfile>) => {
    setUser(prev => ({
      ...prev,
      ...profileData,
    }));
  };

  const verifyAction = (action: Action, proofNote?: string, proofImageUrl?: string) => {
    const { confidenceLevel, signals, antiFraudAudit } = evaluateVerificationSignals(
      action.verificationType,
      proofNote,
      proofImageUrl,
      true
    );

    const newVerified: VerifiedUserAction = {
      id: `ver_${Date.now()}`,
      actionId: action.id,
      title: action.title,
      category: action.category,
      impactSavedKg: action.estimatedImpactKg,
      verifiedAt: new Date().toISOString(),
      verificationType: action.verificationType,
      confidenceLevel,
      signals,
      antiFraudAudit,
      proofNote: proofNote || `Verified via ${action.verificationType} inspection`,
      proofImageUrl,
      status: 'verified',
    };

    setVerifiedActions(prev => [newVerified, ...prev]);

    const newLedger: ImpactLedgerItem = {
      id: `led_${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
      actionTitle: action.title,
      category: action.category.toUpperCase(),
      co2SavedKg: action.estimatedImpactKg,
      verificationMethod: `${action.verificationType.toUpperCase()} Audit`,
      projectAttributed: 'Sahyadri Western Ghats Native Forestation',
      certificateHash: `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`,
    };

    setImpactLedger(prev => [newLedger, ...prev]);

    showToast(`Action Verified! Saved ${action.estimatedImpactKg} kg CO₂e. Ecosystem nourished.`, 'success');
  };

  const completeOnboarding = (answers: OnboardingAnswers) => {
    setOnboardingAnswers(answers);
    const calculated = calculateOnboardingFootprint(answers);
    setUser(prev => ({
      ...prev,
      onboarded: true,
      location: `${answers.locationCity}`,
      city: answers.locationCity.split(',')[0],
      householdSize: answers.householdSize,
      isFamilyMode: answers.mode === 'family',
      onboardingAnswers: answers,
      personalTargetKg: calculated.personalTargetKg,
    }));
    showToast('Carbon Footprint Profile Created & Personalized Target Set!', 'success');
    setCurrentPage('dashboard');
  };

  const resetDemoData = () => {
    setUser(DEMO_USER_PROFILE);
    setOnboardingAnswers(DEMO_ONBOARDING_ANSWERS);
    setVerifiedActions(INITIAL_VERIFIED_ACTIONS);
    setImpactLedger(INITIAL_IMPACT_LEDGER);
    setCurrentLocationState(DEFAULT_LOCATION);
    localStorage.removeItem('ecosahara_user');
    localStorage.removeItem('ecosahara_actions');
    localStorage.removeItem('ecosahara_ledger');
    localStorage.removeItem('ecosahara_location');
    showToast('Reset to default demo state for Pune', 'info');
  };

  const toggleFamilyMode = () => {
    setUser(prev => {
      const nextFamily = !prev.isFamilyMode;
      const updatedAnswers: OnboardingAnswers = {
        ...prev.onboardingAnswers,
        mode: nextFamily ? 'family' : 'individual',
        householdSize: prev.householdSize || 4,
        locationCity: prev.city || 'Pune',
      };
      setOnboardingAnswers(updatedAnswers);
      showToast(`Switched to ${nextFamily ? 'Family Mode (Shared Carbon Allocation)' : 'Individual Mode'}`, 'info');
      return {
        ...prev,
        isFamilyMode: nextFamily,
        onboardingAnswers: updatedAnswers,
      };
    });
  };

  return (
    <EcoContext.Provider
      value={{
        user,
        summary,
        verifiedActions,
        gardenState,
        consistencyDays,
        consistencyStats,
        consistencyInsights,
        impactLedger,
        currentPage,
        setCurrentPage,
        currentLocation,
        setLocation,
        useGpsLocation,
        searchLocations,
        locationError,
        isLocationLoading,
        isLocationModalOpen,
        openLocationModal,
        closeLocationModal,
        isEcoGuideOpen,
        openEcoGuide,
        closeEcoGuide,
        isEcoGeniusChatOpen,
        openEcoGeniusChat,
        closeEcoGeniusChat,
        toast,
        showToast,
        clearToast,
        verifyAction,
        completeOnboarding,
        updateUserProfile,
        resetDemoData,
        toggleFamilyMode,
      }}
    >
      {children}
    </EcoContext.Provider>
  );
};

export const useEco = () => {
  const context = useContext(EcoContext);
  if (!context) {
    throw new Error('useEco must be used within an EcoProvider');
  }
  return context;
};
