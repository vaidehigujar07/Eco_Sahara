import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-floating border border-sand-300 overflow-hidden z-10 my-8">
        <div className="flex items-start justify-between p-5 sm:p-6 border-b border-sand-200/80 bg-sand-50/60">
          <div>
            <h3 className="text-xl font-serif font-bold text-charcoal-900">{title}</h3>
            {subtitle && <p className="text-xs text-charcoal-500 mt-1">{subtitle}</p>}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            icon={<X className="w-5 h-5 text-charcoal-500" />}
            aria-label="Close modal"
          />
        </div>

        <div className="p-5 sm:p-6 max-h-[70vh] overflow-y-auto">{children}</div>

        {footer && <div className="p-4 sm:p-5 border-t border-sand-200 bg-sand-50/80 flex justify-end gap-3">{footer}</div>}
      </div>
    </div>
  );
};
