import React from 'react';
import { clsx } from 'clsx';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'flat' | 'bordered' | 'interactive';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  className,
  ...props
}) => {
  const baseStyles = 'bg-white rounded-2xl transition-all duration-200';

  const variants = {
    default: 'border border-sand-300/80 shadow-subtle hover:shadow-card',
    flat: 'bg-sand-50/70 border border-sand-200',
    bordered: 'border-2 border-sand-300',
    interactive: 'border border-sand-300/80 shadow-subtle hover:shadow-card hover:border-forest-400 cursor-pointer active:scale-[0.995]',
  };

  const paddings = {
    none: 'p-0',
    sm: 'p-3 sm:p-4',
    md: 'p-5 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  return (
    <div
      className={clsx(baseStyles, variants[variant], paddings[padding], className)}
      {...props}
    >
      {children}
    </div>
  );
};
