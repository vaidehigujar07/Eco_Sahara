import React, { useState } from 'react';
import { CarbonEquivalent } from '../../types/equivalents';
import { calculateCarbonEquivalents } from '../../services/equivalentsEngine';
import { Card } from './Card';
import { TreePine, Utensils, Car, Smartphone, Info, Sparkles } from 'lucide-react';

export interface CarbonEquivalentCardProps {
  valueKg: number;
  title?: string;
  className?: string;
}

export const CarbonEquivalentCard: React.FC<CarbonEquivalentCardProps> = ({
  valueKg,
  title = 'Human Impact Equivalents',
  className,
}) => {
  const [selectedEquiv, setSelectedEquiv] = useState<CarbonEquivalent | null>(null);
  const equivalents = calculateCarbonEquivalents(valueKg);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'TreePine':
        return <TreePine className="w-5 h-5 text-forest-700" />;
      case 'Utensils':
        return <Utensils className="w-5 h-5 text-earth-600" />;
      case 'Car':
        return <Car className="w-5 h-5 text-amber-600" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-water-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-forest-600" />;
    }
  };

  return (
    <Card variant="flat" className={`p-6 space-y-4 bg-sand-50/80 border-sand-300/80 ${className}`}>
      <div className="flex items-center justify-between border-b border-sand-200 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-forest-700" />
          <h4 className="text-sm font-serif font-bold text-charcoal-900">{title}</h4>
        </div>
        <span className="text-[10px] text-charcoal-500 font-bold uppercase tracking-wider">
          Approximate Comparisons
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {equivalents.map(eq => (
          <button
            key={eq.id}
            onClick={() => setSelectedEquiv(eq)}
            className="p-3.5 bg-white rounded-2xl border border-sand-300/90 text-left transition-all hover:border-forest-400 hover:shadow-subtle focus:outline-none"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-sand-100 rounded-xl">{getIcon(eq.iconName)}</div>
              <span className="text-xs font-bold text-charcoal-900">{eq.label}</span>
            </div>
            <p className="text-xs text-charcoal-600 leading-snug">{eq.approximatePhrase}</p>
          </button>
        ))}
      </div>

      {/* Formula & Methodology Drawer Modal */}
      {selectedEquiv && (
        <div className="mt-3 p-4 bg-charcoal-800 text-sand-50 rounded-2xl text-xs space-y-2 border border-charcoal-700 animate-slide-up">
          <div className="flex items-center justify-between font-bold text-sage-200">
            <span className="flex items-center gap-1.5">
              <Info className="w-4 h-4 text-sage-300" /> Equivalence Calculation Standard
            </span>
            <button onClick={() => setSelectedEquiv(null)} className="text-sand-400 hover:text-white font-mono">
              ✕ Close
            </button>
          </div>
          <p className="text-sand-200 font-semibold">{selectedEquiv.approximatePhrase}</p>
          <div className="pt-1 border-t border-charcoal-700 text-sand-300 space-y-1">
            <p>Formula: <strong className="text-white font-mono">{selectedEquiv.formula}</strong></p>
            <p>Assumption: <span className="text-sand-200">{selectedEquiv.assumption}</span></p>
            <p>Source: <span className="text-sage-200 font-bold">{selectedEquiv.source}</span></p>
          </div>
          <div className="text-[10px] text-sand-400 pt-1 italic">
            Calculated conservatively. Framed strictly as an approximate physical comparison.
          </div>
        </div>
      )}
    </Card>
  );
};
