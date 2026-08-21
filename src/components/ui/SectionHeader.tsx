import React from 'react';
import { clsx } from 'clsx';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  action?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  eyebrow,
  action,
  align = 'left',
  className,
}) => {
  return (
    <div className={clsx('flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8', className)}>
      <div className={clsx('space-y-1.5', align === 'center' && 'text-center mx-auto')}>
        {eyebrow && (
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-forest-600 bg-forest-50 px-2.5 py-1 rounded-md border border-forest-100">
            {eyebrow}
          </span>
        )}
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 tracking-tight">
          {title}
        </h2>
        {subtitle && <p className="text-sm sm:text-base text-charcoal-600 max-w-2xl font-sans leading-relaxed">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};
