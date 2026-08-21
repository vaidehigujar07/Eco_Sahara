import React, { useState } from 'react';
import { Action, ActionLifecycleState } from '../../types/actions';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { CarbonValue } from '../ui/CarbonValue';
import { AntiFraudBadge } from '../ui/AntiFraudBadge';
import { ShieldCheck, Clock, Camera, FileText, Zap, Play, CheckCircle2 } from 'lucide-react';

export interface ActionCardProps {
  action: Action;
  onVerify: (action: Action) => void;
  isVerifiedToday?: boolean;
}

export const ActionCard: React.FC<ActionCardProps> = ({ action, onVerify, isVerifiedToday = false }) => {
  const [lifecycleState, setLifecycleState] = useState<ActionLifecycleState>(
    isVerifiedToday ? 'Verified' : action.lifecycleState || 'Suggested'
  );

  const handleStateClick = () => {
    if (lifecycleState === 'Suggested') {
      setLifecycleState('Started');
    } else if (lifecycleState === 'Started') {
      setLifecycleState('Completed');
    } else if (lifecycleState === 'Completed' || lifecycleState === 'Awaiting Verification') {
      onVerify(action);
    }
  };

  const getVerificationIcon = (type: Action['verificationType']) => {
    switch (type) {
      case 'photo':
        return <Camera className="w-3.5 h-3.5" />;
      case 'receipt':
        return <FileText className="w-3.5 h-3.5" />;
      case 'smart_meter':
        return <Zap className="w-3.5 h-3.5" />;
      default:
        return <ShieldCheck className="w-3.5 h-3.5" />;
    }
  };

  const categoryVariants: Record<string, 'forest' | 'sage' | 'earth' | 'water' | 'sand'> = {
    transportation: 'forest',
    energy: 'sage',
    food: 'earth',
    shopping: 'sand',
    waste: 'water',
    digital: 'sage',
  };

  return (
    <Card variant="default" className="flex flex-col justify-between hover:border-forest-400 space-y-4">
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <Badge variant={categoryVariants[action.category] || 'forest'} size="sm">
            {action.category}
          </Badge>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-charcoal-500">
            <Clock className="w-3.5 h-3.5 text-charcoal-400" />
            <span>{action.timeEstimate}</span>
          </div>
        </div>

        <h4 className="text-base font-serif font-bold text-charcoal-900 leading-snug mb-1">
          {action.title}
        </h4>

        {action.whyRecommended && (
          <p className="text-[11px] text-forest-800 bg-forest-50 p-2 rounded-xl border border-forest-200 mb-2 font-medium">
            Recommended: {action.whyRecommended}
          </p>
        )}

        <p className="text-xs text-charcoal-600 line-clamp-2 leading-relaxed mb-3">
          {action.description}
        </p>

        <AntiFraudBadge confidenceLevel={action.confidenceLevel || 'HIGH'} />
      </div>

      <div className="pt-3 border-t border-sand-200 space-y-3">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-charcoal-400 block">Verified Reduction</span>
            <CarbonValue valueKg={action.estimatedImpactKg} size="md" />
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-charcoal-400 block">Method</span>
            <Badge variant="sand" size="sm" icon={getVerificationIcon(action.verificationType)}>
              {action.verificationType.replace('_', ' ')}
            </Badge>
          </div>
        </div>

        {/* Action Lifecycle Buttons */}
        {lifecycleState === 'Verified' || isVerifiedToday ? (
          <Button variant="secondary" size="sm" fullWidth disabled icon={<CheckCircle2 className="w-4 h-4 text-emerald-700" />}>
            Verified & Recorded
          </Button>
        ) : lifecycleState === 'Suggested' ? (
          <Button variant="outline" size="sm" fullWidth onClick={handleStateClick} icon={<Play className="w-4 h-4 text-forest-700" />}>
            Start Action
          </Button>
        ) : lifecycleState === 'Started' ? (
          <Button variant="earth" size="sm" fullWidth onClick={handleStateClick} icon={<CheckCircle2 className="w-4 h-4 text-sand-50" />}>
            Mark Action Completed
          </Button>
        ) : (
          <Button variant="primary" size="sm" fullWidth onClick={handleStateClick} icon={<ShieldCheck className="w-4 h-4 text-sage-200" />}>
            Verify Impact Proof
          </Button>
        )}
      </div>
    </Card>
  );
};
