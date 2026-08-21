import React from 'react';
import { CarbonLeak } from '../../types/carbon';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { CarbonValue } from '../ui/CarbonValue';
import { ConfidenceBadge } from '../ui/ConfidenceBadge';
import { AlertCircle, ArrowRight, Sparkles } from 'lucide-react';

export interface LeakCardProps {
  leak: CarbonLeak;
  onRemedy: (remedyActionId: string) => void;
}

export const LeakCard: React.FC<LeakCardProps> = ({ leak, onRemedy }) => {
  return (
    <Card variant="default" className="border-l-4 border-l-sage-500 bg-gradient-to-r from-sage-50/30 via-white to-white p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Badge variant="sage" size="sm" icon={<Sparkles className="w-3.5 h-3.5 text-forest-700" />}>
            Primary Opportunity Area
          </Badge>
          <span className="text-[11px] font-bold text-forest-800 uppercase tracking-wider">
            {leak.category} • {leak.frequency}
          </span>
        </div>

        <ConfidenceBadge confidence={leak.confidence} />
      </div>

      <div className="space-y-2">
        <h4 className="text-xl font-serif font-bold text-charcoal-900">{leak.title}</h4>
        <p className="text-xs text-charcoal-700 font-semibold">{leak.whatIsHappening}</p>
        <p className="text-xs text-charcoal-600 leading-relaxed font-sans">{leak.whyItMatters}</p>
      </div>

      <div className="p-4 bg-sand-100/80 rounded-2xl border border-sand-300 space-y-2">
        <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Smallest Realistic Step:</span>
        <p className="text-xs font-bold text-forest-900">{leak.smallestRealisticImprovement}</p>
        <div className="pt-2 flex items-center justify-between border-t border-sand-300 text-xs">
          <span className="text-charcoal-600">Estimated Savings Potential:</span>
          <span className="font-bold text-forest-800">
            ~{leak.potentialReductionKg} kg CO₂e / day ({leak.potentialAnnualSavingsKg} kg / yr)
          </span>
        </div>
      </div>

      <div className="pt-2 flex justify-end">
        <Button
          variant="primary"
          size="sm"
          onClick={() => onRemedy(leak.remedyActionId)}
          icon={<ArrowRight className="w-4 h-4 text-sage-200" />}
          iconPosition="right"
        >
          Explore Step in EcoRoute
        </Button>
      </div>
    </Card>
  );
};
