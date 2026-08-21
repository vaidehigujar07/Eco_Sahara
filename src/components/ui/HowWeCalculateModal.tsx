import React from 'react';
import { Modal } from './Modal';
import { EMISSION_FACTORS } from '../../data/emissionFactors';
import { ShieldCheck, Info, FileText } from 'lucide-react';

export interface HowWeCalculateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowWeCalculateModal: React.FC<HowWeCalculateModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="How We Calculate Your Carbon Footprint"
      subtitle="Complete calculation transparency and scientific emission factor disclosures."
    >
      <div className="space-y-6">
        <div className="p-4 bg-sand-100 rounded-2xl border border-sand-300 space-y-2 text-xs text-charcoal-700">
          <div className="flex items-center gap-2 font-bold text-sm text-charcoal-900">
            <ShieldCheck className="w-5 h-5 text-forest-700" />
            <span>Deterministic Science Standard</span>
          </div>
          <p className="leading-relaxed">
            Eco Sahara relies on pure application logic equations derived from official IPCC, DEFRA, and Central Electricity Authority (CEA) India Grid baselines. We never claim absolute physical certainty; all metrics represent high-confidence regional estimates.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
            Active Emission Factor Equations
          </h4>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {EMISSION_FACTORS.map(ef => (
              <div key={ef.id} className="p-3.5 bg-white rounded-2xl border border-sand-300 text-xs space-y-1.5 shadow-subtle">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-charcoal-900 text-sm">{ef.name}</span>
                  <span className="font-bold text-forest-800 bg-forest-50 px-2 py-0.5 rounded-md border border-forest-200">
                    {ef.factorKgCO2ePerUnit} kg / {ef.unit}
                  </span>
                </div>
                <p className="text-charcoal-600">Category: <strong className="text-charcoal-800 uppercase">{ef.category}</strong></p>
                <div className="pt-1 border-t border-sand-200 text-[11px] text-charcoal-500 space-y-0.5">
                  <p>Source: <strong>{ef.source}</strong> ({ef.region})</p>
                  <p>Confidence: <strong className="text-forest-700">{ef.confidence} Confidence</strong></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
