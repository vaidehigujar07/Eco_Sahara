import React, { useState } from 'react';
import { Action } from '../../types/actions';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { CarbonValue } from '../ui/CarbonValue';
import { Badge } from '../ui/Badge';
import { Camera, ShieldCheck, Upload, MapPin, QrCode, AlertCircle, CheckCircle2 } from 'lucide-react';

export interface VerificationModalProps {
  action: Action | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmVerification: (action: Action, proofNote: string, proofImageUrl?: string) => void;
}

export const VerificationModal: React.FC<VerificationModalProps> = ({
  action,
  isOpen,
  onClose,
  onConfirmVerification,
}) => {
  const [proofNote, setProofNote] = useState('');
  const [isSimulatedUpload, setIsSimulatedUpload] = useState(false);
  const [gpsConsentGranted, setGpsConsentGranted] = useState(false);
  const [showLocationPermissionModal, setShowLocationPermissionModal] = useState(false);

  if (!action) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmVerification(
      action,
      proofNote || `Verified via ${action.verificationType} audit`,
      isSimulatedUpload ? 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09' : undefined
    );
    setProofNote('');
    setIsSimulatedUpload(false);
    onClose();
  };

  return (
    <>
      <Modal
        isOpen={isOpen && !showLocationPermissionModal}
        onClose={onClose}
        title={`Verify ${action.title}`}
        subtitle="Submit supporting signals to verify your environmental action and record CO₂e savings."
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="p-4 bg-sand-100 rounded-2xl border border-sand-300/80 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-charcoal-500 uppercase block">Action Reduction</span>
              <span className="text-sm font-serif font-bold text-charcoal-900">{action.title}</span>
            </div>
            <CarbonValue valueKg={action.estimatedImpactKg} size="lg" />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
              Verification Requirement: {action.verificationType.replace('_', ' ')}
            </label>
            <div className="p-3 bg-forest-50 border border-forest-200 rounded-xl text-xs text-forest-900 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
              <p>{action.verificationInstructions}</p>
            </div>
          </div>

          {/* Multi-Signal Verification Options */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
              Supporting Proof Signals
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Option A: Upload Photo/Ticket Receipt */}
              <div
                onClick={() => setIsSimulatedUpload(true)}
                className={`p-4 rounded-2xl border text-center cursor-pointer transition-colors ${
                  isSimulatedUpload
                    ? 'border-2 border-forest-600 bg-forest-50/70 text-forest-900'
                    : 'border-sand-300 hover:border-forest-500 bg-sand-50 text-charcoal-600'
                }`}
              >
                {isSimulatedUpload ? (
                  <div className="flex flex-col items-center gap-1">
                    <CheckCircle2 className="w-6 h-6 text-forest-600" />
                    <span className="text-xs font-bold">Proof Receipt Attached</span>
                    <Badge variant="sage" size="sm">DEMO SIMULATED</Badge>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <Upload className="w-6 h-6 text-charcoal-400" />
                    <span className="text-xs font-semibold">Upload Photo / QR Receipt</span>
                    <span className="text-[10px] text-charcoal-400">Scan Pune Metro Ticket</span>
                  </div>
                )}
              </div>

              {/* Option B: Location Geofence Check-in */}
              <div
                onClick={() => setShowLocationPermissionModal(true)}
                className={`p-4 rounded-2xl border text-center cursor-pointer transition-colors ${
                  gpsConsentGranted
                    ? 'border-2 border-forest-600 bg-forest-50/70 text-forest-900'
                    : 'border-sand-300 hover:border-forest-500 bg-sand-50 text-charcoal-600'
                }`}
              >
                {gpsConsentGranted ? (
                  <div className="flex flex-col items-center gap-1">
                    <MapPin className="w-6 h-6 text-forest-600" />
                    <span className="text-xs font-bold">GPS Geofence Verified</span>
                    <Badge variant="sage" size="sm">DEMO SIMULATED</Badge>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <MapPin className="w-6 h-6 text-charcoal-400" />
                    <span className="text-xs font-semibold">GPS Transit Check-in</span>
                    <span className="text-[10px] text-charcoal-400">Requires Permission</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
              Verification Note (Optional)
            </label>
            <input
              type="text"
              value={proofNote}
              onChange={e => setProofNote(e.target.value)}
              placeholder="e.g. Pune Metro Vanaz station ticket QR scanned"
              className="w-full px-4 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-600"
            />
          </div>

          <div className="pt-3 border-t border-sand-200 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" icon={<ShieldCheck className="w-4 h-4 text-sage-200" />}>
              Submit & Verify Impact
            </Button>
          </div>
        </form>
      </Modal>

      {/* Explicit Location Permission Modal */}
      <Modal
        isOpen={showLocationPermissionModal}
        onClose={() => setShowLocationPermissionModal(false)}
        title="Location Permission Request"
        subtitle="Eco Sahara never silently collects location data."
      >
        <div className="space-y-4">
          <div className="p-4 bg-forest-50 border border-forest-200 rounded-2xl text-xs text-forest-900 space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm">
              <MapPin className="w-4 h-4 text-forest-700" />
              <span>Location Geofence Verification</span>
            </div>
            <p className="leading-relaxed">
              We use your device location solely during check-in to confirm proximity to Pune Metro stations or EV charging hubs. Location data is audited locally and never sold or used for ad tracking.
            </p>
          </div>

          <div className="pt-3 border-t border-sand-200 flex justify-end gap-3">
            <Button variant="outline" onClick={() => setShowLocationPermissionModal(false)}>
              Deny
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setGpsConsentGranted(true);
                setShowLocationPermissionModal(false);
              }}
            >
              Grant GPS Permission (DEMO SIMULATED)
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
