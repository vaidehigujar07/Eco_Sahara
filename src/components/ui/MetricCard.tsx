import React from 'react';
import { Card } from './Card';
import { CarbonValue } from './CarbonValue';
import { ConfidenceBadge } from './ConfidenceBadge';

export interface MetricCardProps {
  title: string;
  valueKg: number;
  subtitle?: string;
  icon?: React.ReactNode;
  targetKg?: number;
  confidence?: 'High' | 'Medium' | 'Estimated';
  badgeText?: string;
  badgeVariant?: 'forest' | 'sage' | 'earth' | 'water' | 'sand';
  trendLabel?: string;
  isHighlight?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  valueKg,
  subtitle,
  icon,
  targetKg,
  confidence = 'High',
  badgeText,
  badgeVariant = 'forest',
  trendLabel,
  isHighlight = false,
}) => {
  const pctOfTarget = targetKg ? Math.min(100, Math.round((valueKg / targetKg) * 100)) : null;

  return (
    <Card
      variant={isHighlight ? 'default' : 'flat'}
      className={isHighlight ? 'bg-gradient-to-br from-white to-sand-50 border-forest-300/60' : ''}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-charcoal-500 uppercase tracking-wider">{title}</span>
          {badgeText && (
            <span className={`inline-block ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase bg-${badgeVariant}-100 text-${badgeVariant}-800`}>
              {badgeText}
            </span>
          )}
        </div>
        {icon && <div className="p-2.5 rounded-xl bg-forest-50 text-forest-700 shrink-0">{icon}</div>}
      </div>

      <div className="my-2">
        <CarbonValue valueKg={valueKg} size="lg" />
      </div>

      {pctOfTarget !== null && targetKg !== undefined && (
        <div className="mt-3 space-y-1.5 border-t border-sand-200/80 pt-3">
          <div className="flex justify-between text-xs text-charcoal-600 font-medium">
            <span>Target: {targetKg} kg CO₂e</span>
            <span className={pctOfTarget > 85 ? 'text-earth-500 font-semibold' : 'text-forest-700 font-semibold'}>
              {pctOfTarget}% of capacity
            </span>
          </div>
          <div className="w-full bg-sand-200 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                pctOfTarget > 85 ? 'bg-earth-400' : 'bg-forest-600'
              }`}
              style={{ width: `${pctOfTarget}%` }}
            />
          </div>
        </div>
      )}

      {subtitle && <p className="text-xs text-charcoal-500 mt-2">{subtitle}</p>}

      {trendLabel && (
        <div className="mt-2 text-xs font-medium text-forest-700 flex items-center gap-1">
          <span>{trendLabel}</span>
        </div>
      )}

      <div className="mt-3 pt-2 flex items-center justify-between border-t border-sand-200/50">
        <ConfidenceBadge confidence={confidence} />
      </div>
    </Card>
  );
};
