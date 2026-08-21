import React from 'react';
import { SectorFootprint } from '../../types/carbon';
import { Card } from '../ui/Card';
import { CarbonValue } from '../ui/CarbonValue';
import { ProgressBar } from '../ui/ProgressBar';
import { Car, Zap, Utensils, ShoppingBag, Trash2, Laptop } from 'lucide-react';

export interface CategoryBreakdownProps {
  sectors: SectorFootprint[];
}

export const CategoryBreakdown: React.FC<CategoryBreakdownProps> = ({ sectors }) => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Car':
        return <Car className="w-4 h-4 text-forest-800" />;
      case 'Zap':
        return <Zap className="w-4 h-4 text-sage-600" />;
      case 'Utensils':
        return <Utensils className="w-4 h-4 text-earth-600" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-4 h-4 text-earth-400" />;
      case 'Trash2':
        return <Trash2 className="w-4 h-4 text-water-600" />;
      case 'Laptop':
        return <Laptop className="w-4 h-4 text-sage-500" />;
      default:
        return <Car className="w-4 h-4 text-forest-700" />;
    }
  };

  return (
    <Card variant="default" className="space-y-6">
      <div className="flex items-center justify-between border-b border-sand-200 pb-4">
        <div>
          <h3 className="text-xl font-serif font-bold text-charcoal-900">Footprint Breakdown by Sector</h3>
          <p className="text-xs text-charcoal-500">Deterministic LCA allocations for Pune household context</p>
        </div>
        <span className="text-xs font-semibold text-forest-800 bg-forest-50 px-3 py-1 rounded-full border border-forest-200">
          6 Active Categories
        </span>
      </div>

      <div className="space-y-4">
        {sectors.map(sec => (
          <div key={sec.category} className="p-4 bg-sand-50/80 rounded-2xl border border-sand-200/90 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white rounded-xl shadow-subtle border border-sand-300">
                  {getCategoryIcon(sec.iconName)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-charcoal-900">{sec.label}</h4>
                  <span className="text-[11px] text-charcoal-500 font-medium block">
                    Primary: {sec.primaryContributor}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <CarbonValue valueKg={sec.amountKg} size="sm" />
                <span className="text-[10px] font-bold text-charcoal-500 block uppercase">
                  {sec.percentage}% of total
                </span>
              </div>
            </div>

            <ProgressBar
              percentage={sec.percentage}
              color={sec.category === 'transportation' ? 'forest' : sec.category === 'energy' ? 'sage' : 'earth'}
              height="sm"
            />
          </div>
        ))}
      </div>
    </Card>
  );
};
