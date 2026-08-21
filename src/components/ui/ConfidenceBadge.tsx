import React, { useState } from 'react';
import { ShieldCheck, Info } from 'lucide-react';
import { Badge } from './Badge';

export interface ConfidenceBadgeProps {
  confidence?: 'High' | 'Medium' | 'Estimated';
  sourceText?: string;
  assumptions?: string[];
}

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({
  confidence = 'High',
  sourceText = 'DEFRA 2023 & CEA India Grid Baseline',
  assumptions = [],
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const config = {
    High: { variant: 'forest' as const, label: 'High Confidence (Verified IPCC/CEA Factors)' },
    Medium: { variant: 'sage' as const, label: 'Medium Confidence (Regional Estimate)' },
    Estimated: { variant: 'sand' as const, label: 'Modeled Baseline Estimate' },
  };

  const current = config[confidence] || config.High;

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setShowTooltip(!showTooltip)}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="focus:outline-none rounded-lg"
        aria-label="View calculation methodology confidence"
      >
        <Badge variant={current.variant} size="sm" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
          {confidence} Confidence
        </Badge>
      </button>

      {showTooltip && (
        <div className="absolute z-30 bottom-full left-0 mb-2 w-72 p-3 bg-charcoal-800 text-sand-50 rounded-xl shadow-floating text-xs space-y-2 border border-charcoal-600">
          <div className="flex items-center gap-1.5 font-semibold text-sage-200">
            <Info className="w-4 h-4 text-sage-300" />
            <span>Deterministic Calculation Standard</span>
          </div>
          <p className="text-sand-200 leading-relaxed">
            Data Source: <strong className="text-white">{sourceText}</strong>
          </p>
          {assumptions.length > 0 && (
            <div className="border-t border-charcoal-700 pt-2 space-y-1">
              <span className="text-sand-400 font-medium">Assumptions applied:</span>
              <ul className="list-disc list-inside text-sand-300 space-y-0.5 pl-1">
                {assumptions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="text-[10px] text-sand-400 pt-1 italic">
            Zero AI speculation. All calculations follow deterministic LCA equations.
          </div>
        </div>
      )}
    </div>
  );
};
