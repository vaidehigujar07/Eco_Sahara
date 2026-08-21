import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { clsx } from 'clsx';

export interface ToastProps {
  message: string;
  type?: 'success' | 'info' | 'error';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />,
    info: <Info className="w-5 h-5 text-water-600 shrink-0" />,
    error: <AlertTriangle className="w-5 h-5 text-earth-500 shrink-0" />,
  };

  const bgStyles = {
    success: 'bg-white border-emerald-200 text-charcoal-800 shadow-card',
    info: 'bg-white border-water-200 text-charcoal-800 shadow-card',
    error: 'bg-white border-earth-200 text-charcoal-800 shadow-card',
  };

  return (
    <div
      className={clsx(
        'fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl border max-w-md animate-slide-up',
        bgStyles[type]
      )}
    >
      {icons[type]}
      <p className="text-sm font-medium leading-tight">{message}</p>
      <button
        onClick={onClose}
        className="ml-auto text-charcoal-400 hover:text-charcoal-700 p-1"
        aria-label="Dismiss toast notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
