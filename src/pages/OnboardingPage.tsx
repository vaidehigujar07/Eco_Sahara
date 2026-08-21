import React, { useState } from 'react';
import { useEco } from '../context/EcoContext';
import { OnboardingAnswers } from '../types/user';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ENVIRONMENTAL_AVATARS } from '../data/avatars';
import {
  Users,
  MapPin,
  Car,
  Zap,
  Utensils,
  ShoppingBag,
  Trash2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  User,
  Mail,
  Sparkles,
} from 'lucide-react';

export const OnboardingPage: React.FC = () => {
  const { user, completeOnboarding, updateUserProfile } = useEco();

  const [step, setStep] = useState<number>(0); // Step 0: Profile & Avatar

  // Profile Inputs
  const [name, setName] = useState(user.name || 'Aarav Sharma');
  const [email, setEmail] = useState(user.email || 'aarav.sharma@ecosahara.app');
  const [selectedAvatarId, setSelectedAvatarId] = useState(user.avatarId || 'avatar_neem');

  // Answers
  const [answers, setAnswers] = useState<OnboardingAnswers>({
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
  });

  const selectedAvatar = ENVIRONMENTAL_AVATARS.find(a => a.id === selectedAvatarId) || ENVIRONMENTAL_AVATARS[0];

  const totalSteps = 7;

  const handleNext = () => {
    if (step === 0 && updateUserProfile) {
      updateUserProfile({
        name,
        email,
        avatarId: selectedAvatar.id,
        avatarName: selectedAvatar.name,
        avatarSymbol: selectedAvatar.iconSymbol,
      });
    }
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      completeOnboarding(answers);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Step Indicator */}
      <div className="space-y-2 text-center">
        <Badge variant="forest" size="sm">
          {step === 0 ? 'Step 0 of 7: Profile & Avatar' : `Step ${step} of 7: Baseline Questions`}
        </Badge>
        <h2 className="text-3xl font-serif font-bold text-charcoal-900">
          {step === 0 ? 'Create Your Eco Sahara Profile' : 'Measure Your Carbon Footprint Baseline'}
        </h2>
        <div className="max-w-md mx-auto pt-2">
          <ProgressBar percentage={Math.round((step / totalSteps) * 100)} color="forest" height="sm" />
        </div>
      </div>

      {/* Step 0: Profile & Environmental Avatar */}
      {step === 0 && (
        <Card variant="default" className="p-8 space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-serif font-bold text-charcoal-900">Personal Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">Full Name</label>
                <div className="flex items-center gap-2 px-3.5 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-sm font-semibold text-charcoal-900">
                  <User className="w-4 h-4 text-forest-700" />
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full bg-transparent focus:outline-none"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">Email Address</label>
                <div className="flex items-center gap-2 px-3.5 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-sm font-semibold text-charcoal-900">
                  <Mail className="w-4 h-4 text-forest-700" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full bg-transparent focus:outline-none"
                    placeholder="name@example.com"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
              Select Environmental Avatar:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {ENVIRONMENTAL_AVATARS.map(avatar => {
                const isSelected = avatar.id === selectedAvatarId;
                return (
                  <div
                    key={avatar.id}
                    onClick={() => setSelectedAvatarId(avatar.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'border-2 border-forest-700 bg-forest-50/70 shadow-subtle'
                        : 'border-sand-300 bg-white hover:border-forest-400'
                    }`}
                  >
                    <div className="text-3xl mb-1">{avatar.iconSymbol}</div>
                    <span className="font-serif font-bold text-sm text-charcoal-900 block">{avatar.name}</span>
                    <span className="text-[10px] text-charcoal-500 block italic">{avatar.species}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      )}

      {/* Step 1: Mode & Household */}
      {step === 1 && (
        <Card variant="default" className="p-8 space-y-6">
          <h3 className="text-xl font-serif font-bold text-charcoal-900">Household & Mode</h3>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setAnswers({ ...answers, mode: 'individual' })}
              className={`p-5 rounded-2xl border text-left transition-all ${
                answers.mode === 'individual' ? 'border-2 border-forest-700 bg-forest-50' : 'border-sand-300 bg-white'
              }`}
            >
              <User className="w-6 h-6 text-forest-700 mb-2" />
              <span className="font-bold text-sm text-charcoal-900 block">Individual</span>
              <span className="text-xs text-charcoal-500">Personal footprint assessment</span>
            </button>

            <button
              onClick={() => setAnswers({ ...answers, mode: 'family' })}
              className={`p-5 rounded-2xl border text-left transition-all ${
                answers.mode === 'family' ? 'border-2 border-forest-700 bg-forest-50' : 'border-sand-300 bg-white'
              }`}
            >
              <Users className="w-6 h-6 text-forest-700 mb-2" />
              <span className="font-bold text-sm text-charcoal-900 block">Family Mode</span>
              <span className="text-xs text-charcoal-500">Shared household carbon allocation</span>
            </button>
          </div>
        </Card>
      )}

      {/* Step 2: Location */}
      {step === 2 && (
        <Card variant="default" className="p-8 space-y-6">
          <h3 className="text-xl font-serif font-bold text-charcoal-900">Location Baseline</h3>
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">City / District</label>
            <div className="flex items-center gap-2 px-4 py-3 bg-sand-50 border border-sand-300 rounded-xl">
              <MapPin className="w-5 h-5 text-forest-700" />
              <input
                type="text"
                value={answers.locationCity}
                onChange={e => setAnswers({ ...answers, locationCity: e.target.value })}
                className="w-full text-sm font-semibold bg-transparent focus:outline-none"
              />
            </div>
            <span className="text-xs text-charcoal-500 block">Grid Factor: MSEDCL Maharashtra Grid (0.71 kg CO₂e/kWh)</span>
          </div>
        </Card>
      )}

      {/* Steps 3 to 7: Commute, Energy, Diet, Shopping, Waste */}
      {step >= 3 && step <= 7 && (
        <Card variant="default" className="p-8 space-y-6">
          <h3 className="text-xl font-serif font-bold text-charcoal-900">
            {step === 3 ? 'Transportation Baseline' : step === 4 ? 'Energy Baseline' : step === 5 ? 'Diet Baseline' : step === 6 ? 'Shopping Baseline' : 'Waste Baseline'}
          </h3>
          <div className="p-4 bg-sand-50 rounded-2xl border border-sand-200 text-xs text-charcoal-700 space-y-2">
            <p>Parameters configured for <strong>{answers.locationCity}</strong> microclimate.</p>
          </div>
        </Card>
      )}

      {/* Controls */}
      <div className="flex items-center justify-between pt-4 border-t border-sand-300">
        <Button variant="outline" size="md" onClick={handleBack} disabled={step === 0} icon={<ArrowLeft className="w-4 h-4" />}>
          Back
        </Button>

        <Button
          variant="primary"
          size="md"
          onClick={handleNext}
          icon={<ArrowRight className="w-4 h-4 text-sage-200" />}
          iconPosition="right"
        >
          {step === totalSteps ? 'Save Profile & Calculate Baseline' : 'Continue'}
        </Button>
      </div>
    </div>
  );
};
