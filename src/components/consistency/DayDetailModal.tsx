import React from 'react';
import { ConsistencyDay } from '../../types/consistency';
import { Modal } from '../ui/Modal';
import { CarbonValue } from '../ui/CarbonValue';
import { Badge } from '../ui/Badge';
import { ConfidenceBadge } from '../ui/ConfidenceBadge';
import { CheckCircle2, ShieldCheck, AlertCircle, ArrowDownRight } from 'lucide-react';

export interface DayDetailModalProps {
  day: ConsistencyDay | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DayDetailModal: React.FC<DayDetailModalProps> = ({ day, isOpen, onClose }) => {
  if (!day) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Rhythm Detail: ${day.date} (${day.dayOfWeek})`}
      subtitle="Detailed environmental performance breakdown for this specific day."
    >
      <div className="space-y-6">
        {/* Core Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-sand-100 rounded-2xl border border-sand-300">
            <span className="text-xs font-semibold text-charcoal-500 block uppercase">Daily Footprint</span>
            <CarbonValue valueKg={day.footprintKg} size="lg" />
            <span className="text-[10px] text-charcoal-500 mt-1 block">Target: {day.targetKg} kg</span>
          </div>

          <div className="p-4 bg-forest-50 rounded-2xl border border-forest-200">
            <span className="text-xs font-semibold text-forest-800 block uppercase">Consistency Score</span>
            <span className="text-3xl font-extrabold text-forest-900 font-sans">{day.score}%</span>
            <span className="text-[10px] text-forest-700 mt-1 block capitalize">{day.status.replace('_', ' ')}</span>
          </div>
        </div>

        {/* Change from Baseline */}
        <div className="p-4 bg-white rounded-2xl border border-sand-300 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block">Baseline Comparison</span>
          <div className="flex items-center gap-2 text-sm font-bold text-charcoal-900">
            <ArrowDownRight className="w-4 h-4 text-emerald-600" />
            <span>
              {Math.abs(day.changeFromBaselineKg)} kg CO₂e {day.changeFromBaselineKg <= 0 ? 'lower' : 'higher'} than baseline ({day.baselineKg} kg)
            </span>
          </div>
        </div>

        {/* Actions Logged */}
        <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-charcoal-700">
          <div className="p-3 bg-sand-50 rounded-xl border border-sand-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-forest-700" />
            <span>{day.actionsCompletedCount} Actions Completed</span>
          </div>
          <div className="p-3 bg-forest-50 rounded-xl border border-forest-200 flex items-center gap-2 text-forest-900">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>{day.verifiedActionsCount} Verified Actions</span>
          </div>
        </div>

        {/* Primary Contributor & Smallest Opportunity */}
        <div className="space-y-3 pt-2 border-t border-sand-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block mb-1">
              Main Contributor
            </span>
            <p className="text-sm font-semibold text-charcoal-900">{day.mainContributor}</p>
          </div>

          <div className="p-3 bg-earth-50 rounded-xl border border-earth-200 text-xs text-earth-900 space-y-1">
            <span className="font-bold flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 text-earth-600" /> Smallest Realistic Improvement
            </span>
            <p>{day.smallestImprovement}</p>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between">
          <ConfidenceBadge confidence={day.confidence} />
        </div>
      </div>
    </Modal>
  );
};
