import React from 'react';
import { clsx } from 'clsx';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface ProgressBarProps {
  percentage: number;
  label?: string;
  valueText?: string;
  color?: 'forest' | 'sage' | 'earth' | 'water';
  height?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  percentage,
  label,
  valueText,
  color = 'forest',
  height = 'md',
  className,
}) => {
  const prefersReduced = useReducedMotion();

  const colors = {
    forest: 'bg-forest-600',
    sage: 'bg-sage-400',
    earth: 'bg-earth-400',
    water: 'bg-water-400',
  };

  const heights = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  const clampedPct = Math.min(100, Math.max(0, percentage));

  return (
    <div className={clsx('w-full space-y-1.5', className)}>
      {(label || valueText) && (
        <div className="flex justify-between items-center text-xs font-medium">
          {label && <span className="text-charcoal-700 font-semibold">{label}</span>}
          {valueText && <span className="text-charcoal-500">{valueText}</span>}
        </div>
      )}
      <div className={clsx('w-full bg-sand-200 rounded-full overflow-hidden', heights[height])}>
        <div
          className={clsx(
            'h-full rounded-full',
            colors[color],
            prefersReduced ? '' : 'transition-all duration-500 ease-out'
          )}
          style={{ width: `${clampedPct}%` }}
        />
      </div>
    </div>
  );
};
