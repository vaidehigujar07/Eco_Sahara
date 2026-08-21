import React from 'react';
import { CarbonBudget, CarbonDataState } from '../../types/carbon';
import { Card } from './Card';
import { CarbonValue } from './CarbonValue';
import { Badge } from './Badge';
import { ConfidenceBadge } from './ConfidenceBadge';
import { ShieldCheck, Info, TrendingDown, ArrowDownRight } from 'lucide-react';

export interface CarbonBudgetCardProps {
  budget: CarbonBudget;
  dataState?: CarbonDataState;
}

export const CarbonBudgetCard: React.FC<CarbonBudgetCardProps> = ({ budget, dataState = 'ESTIMATED' }) => {
  const pctUsed = Math.min(100, Math.round((budget.currentKg / budget.targetKg) * 100));
  const diffFromBaseline = budget.differenceFromBaselineKg; // e.g. -4.8 kg (lower is better)

  return (
    <Card variant="default" className="p-6 sm:p-8 bg-gradient-to-br from-white via-sand-50/60 to-white border-2 border-forest-200 shadow-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sand-200 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="forest" size="sm">
              Daily Carbon Budget
            </Badge>
            <Badge variant={dataState === 'VERIFIED' ? 'success' : 'sage'} size="sm">
              {dataState}
            </Badge>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-charcoal-900">
            Personal Daily Carbon Budget
          </h3>
        </div>

        <ConfidenceBadge confidence="High" sourceText="CEA Maharashtra Grid & IPCC Emission Factors" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 my-6 items-center">
        {/* Main Budget Display */}
        <div className="sm:col-span-7 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block">
            Current vs Personalized Target
          </span>
          <div className="flex items-baseline gap-2">
            <CarbonValue valueKg={budget.currentKg} size="hero" />
            <span className="text-xl font-serif text-charcoal-400">/ {budget.targetKg} kg</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-forest-800 pt-1">
            <ArrowDownRight className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {Math.abs(diffFromBaseline)} kg CO₂e ({Math.round((Math.abs(diffFromBaseline) / budget.baselineKg) * 100)}%) lower than unoptimized baseline ({budget.baselineKg} kg)
            </span>
          </div>
        </div>

        {/* Progress Bar & Capacity Gauge */}
        <div className="sm:col-span-5 space-y-3 bg-sand-100/70 p-4 rounded-2xl border border-sand-300/80">
          <div className="flex justify-between text-xs font-bold text-charcoal-800">
            <span>Target Capacity Buffer</span>
            <span className={pctUsed > 85 ? 'text-earth-600' : 'text-forest-700'}>
              {budget.remainingKg} kg CO₂e remaining
            </span>
          </div>

          <div className="w-full bg-sand-300 h-3 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                pctUsed > 85 ? 'bg-earth-400' : 'bg-forest-600'
              }`}
              style={{ width: `${pctUsed}%` }}
            />
          </div>

          <span className="text-[10px] text-charcoal-500 block italic leading-tight">
            Target is personalized based on your Pune household inputs, not a universal health/WHO limit.
          </span>
        </div>
      </div>
    </Card>
  );
};
