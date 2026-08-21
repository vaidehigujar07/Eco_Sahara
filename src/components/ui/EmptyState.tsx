import React from 'react';
import { Card } from './Card';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
}) => {
  return (
    <Card variant="flat" className="py-12 px-6 text-center">
      <div className="flex flex-col items-center justify-center max-w-sm mx-auto space-y-3">
        {icon && <div className="p-4 bg-sand-200 text-forest-700 rounded-2xl mb-1">{icon}</div>}
        <h3 className="text-lg font-serif font-bold text-charcoal-900">{title}</h3>
        <p className="text-sm text-charcoal-500 leading-relaxed">{description}</p>
        {action && <div className="pt-3">{action}</div>}
      </div>
    </Card>
  );
};
