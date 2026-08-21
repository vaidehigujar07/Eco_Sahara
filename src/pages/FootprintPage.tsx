import React from 'react';
import { useEco } from '../context/EcoContext';
import { SectionHeader } from '../components/ui/SectionHeader';
import { CategoryBreakdown } from '../components/footprint/CategoryBreakdown';
import { LeakCard } from '../components/footprint/LeakCard';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ConfidenceBadge } from '../components/ui/ConfidenceBadge';
import { EMISSION_FACTORS } from '../data/emissionFactors';
import { Button } from '../components/ui/Button';
import { ShieldCheck, Info, FileText } from 'lucide-react';

export const FootprintPage: React.FC = () => {
  const { summary, setCurrentPage } = useEco();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6">
      <SectionHeader
        eyebrow="Detailed Analytics"
        title="Carbon Footprint Breakdown & Leaks"
        subtitle="Deep dive into your household carbon sources, detected efficiency leaks, and deterministic emission factors."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <CategoryBreakdown sectors={summary.sectors} />
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-serif font-bold text-charcoal-900">Detected Carbon Leaks</h3>
            {summary.biggestOpportunity && (
              <LeakCard
                leak={summary.biggestOpportunity}
                onRemedy={actionId => setCurrentPage('ecoroute')}
              />
            )}
          </div>

          {/* Emission Factors Methodology Directory */}
          <Card variant="default" className="p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-sand-200 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-forest-700" />
                <h4 className="text-base font-serif font-bold text-charcoal-900">Emission Factor Catalog</h4>
              </div>
              <ConfidenceBadge confidence="High" />
            </div>

            <p className="text-xs text-charcoal-600 leading-relaxed">
              Every metric in Eco Sahara is calculated deterministically using authoritative IPCC, DEFRA, and CEA India Grid emission baselines.
            </p>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {EMISSION_FACTORS.map(ef => (
                <div key={ef.id} className="p-3 bg-sand-50 rounded-xl text-xs flex items-center justify-between border border-sand-200">
                  <div>
                    <span className="font-bold text-charcoal-900 block">{ef.name}</span>
                    <span className="text-[10px] text-charcoal-500">{ef.source} • {ef.region}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-forest-800">{ef.factorKgCO2ePerUnit} kg</span>
                    <span className="text-[10px] text-charcoal-500 block">/ {ef.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
