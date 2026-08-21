import React from 'react';
import { clsx } from 'clsx';

export interface CarbonValueProps {
  valueKg: number;
  unit?: 'kg' | 't' | 'g' | 'auto';
  suffix?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  className?: string;
}

export const CarbonValue: React.FC<CarbonValueProps> = ({
  valueKg,
  unit = 'kg',
  suffix = 'CO₂e',
  size = 'md',
  className,
}) => {
  let displayVal = valueKg.toFixed(1);
  let displayUnit = 'kg';

  if (unit === 't' || (unit === 'auto' && valueKg >= 1000)) {
    displayVal = (valueKg / 1000).toFixed(2);
    displayUnit = 't';
  } else if (unit === 'g' || (unit === 'auto' && valueKg < 1.0)) {
    displayVal = (valueKg * 1000).toFixed(0);
    displayUnit = 'g';
  } else {
    displayUnit = 'kg';
  }

  const sizes = {
    sm: 'text-base font-semibold',
    md: 'text-xl sm:text-2xl font-bold',
    lg: 'text-3xl sm:text-4xl font-extrabold',
    xl: 'text-4xl sm:text-5xl font-extrabold',
    hero: 'text-5xl sm:text-6xl font-black font-serif',
  };

  const unitSizes = {
    sm: 'text-xs ml-1',
    md: 'text-xs sm:text-sm ml-1',
    lg: 'text-sm sm:text-base ml-1.5',
    xl: 'text-base sm:text-lg ml-1.5',
    hero: 'text-lg sm:text-xl ml-2 font-sans',
  };

  return (
    <span className={clsx('inline-flex items-baseline font-sans text-charcoal-800 tracking-tight', className)}>
      <span className={sizes[size]}>{displayVal}</span>
      <span className={clsx('font-medium text-charcoal-500 uppercase tracking-wider', unitSizes[size])}>
        {displayUnit} {suffix}
      </span>
    </span>
  );
};
