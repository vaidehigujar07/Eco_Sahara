import React from 'react';
import { ConsistencyDay, ConsistencyStatus, ConsistencyTimeframe, ConsistencyCategoryFilter } from '../../types/consistency';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Tabs } from '../ui/Tabs';

export interface ConsistencyHeatmapProps {
  days: ConsistencyDay[];
  timeframe: ConsistencyTimeframe;
  onTimeframeChange: (timeframe: ConsistencyTimeframe) => void;
  categoryFilter: ConsistencyCategoryFilter;
  onCategoryFilterChange: (category: ConsistencyCategoryFilter) => void;
  onSelectDay: (day: ConsistencyDay) => void;
}

export const ConsistencyHeatmap: React.FC<ConsistencyHeatmapProps> = ({
  days,
  timeframe,
  onTimeframeChange,
  categoryFilter,
  onCategoryFilterChange,
  onSelectDay,
}) => {
  const getCellColorClass = (status: ConsistencyStatus) => {
    switch (status) {
      case 'above_baseline':
        return 'bg-earth-500 text-white shadow-xs';
      case 'near_baseline':
        return 'bg-earth-200 text-earth-900';
      case 'moderate_improvement':
        return 'bg-sage-300 text-forest-900';
      case 'strong_improvement':
        return 'bg-forest-400 text-sand-50';
      case 'excellent_verified':
        return 'bg-forest-700 text-sand-50 shadow-subtle';
      default:
        return 'bg-sand-200 text-charcoal-400';
    }
  };

  const getStatusTextLabel = (status: ConsistencyStatus) => {
    switch (status) {
      case 'above_baseline':
        return 'Above Baseline (Opportunity to improve)';
      case 'near_baseline':
        return 'Near Baseline';
      case 'moderate_improvement':
        return 'Moderate Improvement';
      case 'strong_improvement':
        return 'Strong Improvement';
      case 'excellent_verified':
        return 'Excellent Verified Improvement';
      default:
        return 'No Data Logged';
    }
  };

  const timeframeTabs = [
    { id: '30d', label: '30 Days' },
    { id: '90d', label: '90 Days' },
    { id: '365d', label: '1 Year' },
  ];

  const categoryTabs = [
    { id: 'all', label: 'All Sectors' },
    { id: 'transportation', label: 'Transport' },
    { id: 'energy', label: 'Energy' },
    { id: 'food', label: 'Food' },
    { id: 'shopping', label: 'Shopping' },
    { id: 'waste', label: 'Waste' },
    { id: 'water', label: 'Water' },
    { id: 'biodiversity', label: 'Biodiversity' },
  ];

  return (
    <Card variant="default" className="p-6 space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-sand-200 pb-4">
        <div>
          <Badge variant="forest" size="sm">Signature Feature</Badge>
          <h3 className="text-2xl font-serif font-bold text-charcoal-900 mt-1">Your Environmental Rhythm</h3>
          <p className="text-xs text-charcoal-500 font-sans">
            Every cell represents verified environmental behavior relative to your personal baseline.
          </p>
        </div>

        <Tabs
          tabs={timeframeTabs}
          activeTab={timeframe}
          onChange={tabId => onTimeframeChange(tabId as ConsistencyTimeframe)}
        />
      </div>

      {/* Sector Category Filters */}
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500">Filter by Sector:</span>
        <Tabs
          tabs={categoryTabs}
          activeTab={categoryFilter}
          onChange={catId => onCategoryFilterChange(catId as ConsistencyCategoryFilter)}
          variant="pill"
        />
      </div>

      {/* Accessible Heatmap Grid */}
      <div className="pt-2">
        <div
          role="grid"
          aria-label="Environmental Rhythm consistency heatmap"
          className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto pb-4 pt-1 no-scrollbar"
        >
          {days.map((day, idx) => {
            const accessibleLabel = `${day.date} (${day.dayOfWeek}): Footprint ${day.footprintKg} kg CO₂e, Target ${day.targetKg} kg, ${getStatusTextLabel(day.status)}, Score ${day.score}%`;

            return (
              <button
                key={day.date || idx}
                role="gridcell"
                aria-label={accessibleLabel}
                onClick={() => onSelectDay(day)}
                title={accessibleLabel}
                className={`w-4 h-4 sm:w-5 sm:h-5 rounded-md transition-all transform hover:scale-125 hover:z-10 focus:outline-none focus:ring-2 focus:ring-forest-600 focus:ring-offset-1 ${getCellColorClass(
                  day.status
                )}`}
              />
            );
          })}
        </div>
      </div>

      {/* Legend & Color Explanation with Accessible Text */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-sand-200 text-xs text-charcoal-600">
        <span className="font-semibold text-charcoal-700">Rhythm Intensity Legend:</span>
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-sand-200" aria-hidden="true" /> No Data
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-earth-500" aria-hidden="true" /> Above Baseline (Opportunity)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-earth-200" aria-hidden="true" /> Near Baseline
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-sage-300" aria-hidden="true" /> Moderate Improvement
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-forest-400" aria-hidden="true" /> Strong Improvement
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-forest-700" aria-hidden="true" /> Rich Verified Green
          </span>
        </div>
      </div>
    </Card>
  );
};
