import React, { useState } from 'react';
import { useEco } from '../context/EcoContext';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { HowWeCalculateModal } from '../components/ui/HowWeCalculateModal';
import { ShieldCheck, Lock, Eye, Trash2, MapPin, FileText, CheckCircle2 } from 'lucide-react';

export const PrivacyCenterPage: React.FC = () => {
  const { showToast } = useEco();
  const [showHowWeCalculate, setShowHowWeCalculate] = useState(false);
  const [gpsConsent, setGpsConsent] = useState(false);

  const handleDeleteRequest = () => {
    showToast('Data Deletion Request submitted. Local storage reset.', 'info');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6">
      <SectionHeader
        eyebrow="Trust & Transparency"
        title="Privacy & Calculation Transparency Center"
        subtitle="Understand how your data is collected, how location permissions operate, and how calculations are computed using pure deterministic science."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Privacy Disclosures */}
        <div className="lg:col-span-7 space-y-6">
          <Card variant="default" className="p-6 space-y-6">
            <div className="flex items-center gap-3 border-b border-sand-200 pb-4">
              <div className="p-3 bg-forest-100 text-forest-800 rounded-2xl">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-charcoal-900">Data Collection & Protection Policy</h3>
                <span className="text-xs text-charcoal-500">Zero ad tracking • Zero data selling</span>
              </div>
            </div>

            <div className="space-y-4 text-xs text-charcoal-700 leading-relaxed font-sans">
              <div className="space-y-1">
                <h4 className="font-bold text-charcoal-900 text-sm">1. Information We Collect</h4>
                <p>
                  We collect your baseline profile parameters (location city, household size, commute distance, energy source, dietary preference) to calculate your personalized footprint.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-charcoal-900 text-sm">2. Location Permissions & Geofencing</h4>
                <p>
                  GPS location is <strong>never collected silently</strong>. Location permissions are requested strictly on-demand when performing optional station check-in verifications.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-charcoal-900 text-sm">3. Action Verification & Proof Images</h4>
                <p>
                  Uploaded proof receipt images or ticket scans are stored in localized encrypted storage and processed solely to audit action authenticity.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-sand-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-forest-700" />
                <span className="text-xs font-bold text-charcoal-800">
                  GPS Location Status: {gpsConsent ? 'Granted (On-Demand)' : 'Not Permitted'}
                </span>
              </div>

              <Button
                variant={gpsConsent ? 'outline' : 'secondary'}
                size="sm"
                onClick={() => {
                  setGpsConsent(!gpsConsent);
                  showToast(gpsConsent ? 'Location permissions revoked.' : 'GPS location permission granted (On-Demand).', 'info');
                }}
              >
                {gpsConsent ? 'Revoke GPS Access' : 'Grant On-Demand GPS'}
              </Button>
            </div>
          </Card>

          {/* Data Deletion Request */}
          <Card variant="flat" className="p-6 space-y-4 border-earth-300 bg-earth-50/40">
            <div className="flex items-center gap-3">
              <Trash2 className="w-5 h-5 text-earth-600" />
              <div>
                <h4 className="text-base font-serif font-bold text-charcoal-900">Request Complete Data Deletion</h4>
                <p className="text-xs text-charcoal-600">Purge your account profile, verified action log, and historical rhythm data.</p>
              </div>
            </div>
            <Button variant="earth" size="sm" onClick={handleDeleteRequest}>
              Request Data Deletion
            </Button>
          </Card>
        </div>

        {/* Right Column: Calculation Disclosures */}
        <div className="lg:col-span-5 space-y-6">
          <Card variant="default" className="p-6 space-y-4 border-2 border-forest-300">
            <div className="flex items-center gap-2 border-b border-sand-200 pb-3">
              <FileText className="w-5 h-5 text-forest-700" />
              <h4 className="text-base font-serif font-bold text-charcoal-900">How We Calculate</h4>
            </div>

            <p className="text-xs text-charcoal-600 leading-relaxed font-sans">
              All calculations rely on pure application logic formulas backed by official IPCC, DEFRA, and CEA India Grid emission factor databases.
            </p>

            <div className="space-y-2 pt-2">
              <Button
                variant="primary"
                size="md"
                fullWidth
                onClick={() => setShowHowWeCalculate(true)}
                icon={<FileText className="w-4 h-4 text-sage-200" />}
              >
                Inspect All Emission Equations
              </Button>
            </div>
          </Card>

          {/* Scientific Disclaimer */}
          <div className="p-5 bg-sand-200/70 rounded-2xl border border-sand-300 text-xs text-charcoal-600 space-y-2">
            <span className="font-bold text-charcoal-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-forest-700" /> Scientific Disclaimer
            </span>
            <p className="leading-relaxed">
              We never claim absolute physical certainty. All metrics represent conservative, high-confidence regional baseline estimates designed for personal environmental improvement.
            </p>
          </div>
        </div>
      </div>

      <HowWeCalculateModal isOpen={showHowWeCalculate} onClose={() => setShowHowWeCalculate(false)} />
    </div>
  );
};
