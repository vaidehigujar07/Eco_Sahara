import React from 'react';
import { clsx } from 'clsx';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'forest' | 'sage' | 'earth' | 'water' | 'sand' | 'warning' | 'success';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'forest',
  size = 'md',
  icon,
  className,
}) => {
  const variants = {
    forest: 'bg-forest-100 text-forest-800 border-forest-200',
    sage: 'bg-sage-100 text-forest-900 border-sage-200',
    earth: 'bg-earth-100 text-earth-800 border-earth-200',
    water: 'bg-water-100 text-water-800 border-water-200',
    sand: 'bg-sand-200 text-charcoal-700 border-sand-300',
    warning: 'bg-amber-100 text-amber-900 border-amber-200',
    success: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  };

  const sizes = {
    sm: 'text-xs px-2 py-0.5 gap-1 font-medium',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-semibold',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-lg border tracking-wide uppercase',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
