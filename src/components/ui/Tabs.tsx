import React from 'react';
import { clsx } from 'clsx';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  variant?: 'pill' | 'underline';
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  variant = 'pill',
  className,
}) => {
  return (
    <div className={clsx('flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar', className)}>
      {tabs.map(tab => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={clsx(
              'inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all whitespace-nowrap',
              variant === 'pill' &&
                (isActive
                  ? 'bg-forest-700 text-sand-50 shadow-subtle'
                  : 'bg-sand-200/70 text-charcoal-700 hover:bg-sand-300/80'),
              variant === 'underline' &&
                (isActive
                  ? 'border-b-2 border-forest-700 text-forest-800 rounded-none bg-transparent px-2'
                  : 'text-charcoal-500 hover:text-charcoal-800 rounded-none bg-transparent px-2')
            )}
          >
            {tab.icon && <span className="shrink-0">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={clsx(
                  'text-[10px] px-1.5 py-0.5 rounded-full font-bold',
                  isActive ? 'bg-forest-600 text-sand-50' : 'bg-sand-300 text-charcoal-700'
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
