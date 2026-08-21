import React from 'react';

export interface LoadingStateProps {
  lines?: number;
  type?: 'card' | 'list' | 'text';
}

export const LoadingState: React.FC<LoadingStateProps> = ({ lines = 3, type = 'card' }) => {
  if (type === 'card') {
    return (
      <div className="bg-white border border-sand-300/80 rounded-2xl p-6 space-y-4 animate-pulse">
        <div className="flex items-center justify-between">
          <div className="h-4 bg-sand-200 rounded w-1/3" />
          <div className="h-8 w-8 bg-sand-200 rounded-xl" />
        </div>
        <div className="h-10 bg-sand-200 rounded-lg w-2/3" />
        <div className="h-3 bg-sand-200 rounded w-1/2" />
        <div className="pt-3 border-t border-sand-200 flex justify-between">
          <div className="h-3 bg-sand-200 rounded w-1/4" />
          <div className="h-3 bg-sand-200 rounded w-1/4" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 animate-pulse">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="h-4 bg-sand-200 rounded w-full" />
      ))}
    </div>
  );
};
