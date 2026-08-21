import React from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface ProgressRingProps {
  percentage: number; // 0 to 100
  size?: number; // width/height in px
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  color?: string; // CSS color or hex
  backgroundColor?: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  percentage,
  size = 140,
  strokeWidth = 12,
  label,
  sublabel,
  color = '#254836', // forest green
  backgroundColor = '#EAE4D7', // sand
}) => {
  const prefersReduced = useReducedMotion();
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedPct = Math.min(100, Math.max(0, percentage));
  const strokeDashoffset = circumference - (clampedPct / 100) * circumference;

  return (
    <div
      role="progressbar"
      aria-valuenow={clampedPct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ? `${label} ${clampedPct}%` : `Progress ${clampedPct}%`}
      className="relative inline-flex items-center justify-center"
    >
      <svg width={size} height={size} className="transform -rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          className={prefersReduced ? '' : 'transition-all duration-1000 ease-out'}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2">
        {label ? (
          <span className="text-xl sm:text-2xl font-bold font-sans text-charcoal-800 tracking-tight">{label}</span>
        ) : (
          <span className="text-xl sm:text-2xl font-bold font-sans text-charcoal-800">{Math.round(clampedPct)}%</span>
        )}
        {sublabel && <span className="text-[10px] sm:text-xs text-charcoal-500 uppercase font-semibold">{sublabel}</span>}
      </div>
    </div>
  );
};
