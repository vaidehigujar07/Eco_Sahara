import React from 'react';
import { clsx } from 'clsx';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'earth' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  fullWidth = false,
  className,
  disabled,
  ...props
}) => {
  const prefersReduced = useReducedMotion();

  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const motionClass = prefersReduced ? '' : 'transform active:scale-[0.98]';

  const variants = {
    primary: 'bg-forest-700 hover:bg-forest-800 text-sand-50 focus:ring-forest-600 shadow-subtle',
    secondary: 'bg-sage-200 hover:bg-sage-300 text-forest-900 focus:ring-sage-400',
    outline: 'border border-sand-400 hover:border-forest-600 text-charcoal-700 hover:text-forest-800 hover:bg-sand-200 focus:ring-forest-600',
    ghost: 'text-charcoal-600 hover:text-forest-800 hover:bg-sand-200 focus:ring-forest-600',
    earth: 'bg-earth-400 hover:bg-earth-500 text-sand-50 focus:ring-earth-400 shadow-subtle',
    danger: 'bg-red-700 hover:bg-red-800 text-white focus:ring-red-500',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5 font-semibold',
  };

  return (
    <button
      className={clsx(
        baseStyles,
        motionClass,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="inline-flex shrink-0">{icon}</span>}
    </button>
  );
};
