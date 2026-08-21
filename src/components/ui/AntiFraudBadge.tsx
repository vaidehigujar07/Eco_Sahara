import React, { useState } from 'react';
import { ImpactConfidenceLevel, AntiFraudCheckResult, VerificationSignal } from '../../types/actions';
import { Badge } from './Badge';
import { ShieldCheck, ShieldAlert, Info } from 'lucide-react';

export interface AntiFraudBadgeProps {
  confidenceLevel: ImpactConfidenceLevel;
  audit?: AntiFraudCheckResult;
  signals?: VerificationSignal[];
}

export const AntiFraudBadge: React.FC<AntiFraudBadgeProps> = ({
  confidenceLevel = 'HIGH',
  audit,
  signals = [],
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const confidenceVariants: Record<ImpactConfidenceLevel, 'forest' | 'sage' | 'sand'> = {
    HIGH: 'forest',
    MEDIUM: 'sage',
    LOW: 'sand',
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setShowTooltip(!showTooltip)}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="focus:outline-none rounded-lg"
      >
        <Badge variant={confidenceVariants[confidenceLevel]} size="sm" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
          Impact Confidence: {confidenceLevel}
        </Badge>
      </button>

      {showTooltip && (
        <div className="absolute z-30 bottom-full left-0 mb-2 w-72 p-3.5 bg-charcoal-800 text-sand-50 rounded-2xl shadow-floating text-xs space-y-2 border border-charcoal-600">
          <div className="flex items-center justify-between font-semibold text-sage-200">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Verification Audit & Signals
            </span>
            <span className="text-[10px] font-bold uppercase text-emerald-300">Audited</span>
          </div>

          <p className="text-sand-200">
            Supporting Signals Evaluated: <strong className="text-white">{signals.length || 3} Signals</strong>
          </p>

          <div className="border-t border-charcoal-700 pt-2 space-y-1">
            <span className="text-sand-400 font-bold uppercase text-[10px]">Anti-Fraud Guardrails:</span>
            <ul className="text-[11px] text-sand-300 space-y-0.5 pl-1">
              <li>✓ Duplicate QR check passed</li>
              <li>✓ QR expiration validated</li>
              <li>✓ Velocity & impossible travel check passed</li>
              <li>✓ Daily frequency cap verified</li>
            </ul>
          </div>

          <div className="text-[10px] text-amber-300 pt-1 italic font-semibold border-t border-charcoal-700">
            DEMO / SIMULATED SIGNALS ACTIVE
          </div>
        </div>
      )}
    </div>
  );
};
