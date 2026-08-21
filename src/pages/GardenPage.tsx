import React from 'react';
import { useEco } from '../context/EcoContext';
import { SectionHeader } from '../components/ui/SectionHeader';
import { IsometricGarden } from '../components/garden/IsometricGarden';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { TreePine, Sparkles, Droplets, Sun, Award } from 'lucide-react';

export const GardenPage: React.FC = () => {
  const { gardenState } = useEco();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-6">
      <SectionHeader
        eyebrow="My Garden Sanctuary"
        title="Digital Ecosystem Growth"
        subtitle="Watch your desert transform into a thriving oasis as you log verified carbon reductions."
      />

      <IsometricGarden gardenState={gardenState} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card variant="flat" className="p-6 space-y-2">
          <div className="flex items-center gap-2 text-forest-800">
            <Sun className="w-5 h-5" />
            <h4 className="text-base font-serif font-bold">Soil Regeneration</h4>
          </div>
          <p className="text-xs text-charcoal-600 leading-relaxed">
            Current Soil Status: <strong className="text-forest-800">{gardenState.soilHealth}</strong>. High organic carbon retention from home composting & verified actions.
          </p>
        </Card>

        <Card variant="flat" className="p-6 space-y-2">
          <div className="flex items-center gap-2 text-water-700">
            <Droplets className="w-5 h-5" />
            <h4 className="text-base font-serif font-bold">Wetland Water Retention</h4>
          </div>
          <p className="text-xs text-charcoal-600 leading-relaxed">
            Water Retention Index: <strong className="text-water-800">{gardenState.waterRetentionPct}%</strong>. Supports wetland flora and aquatic bio-filters.
          </p>
        </Card>

        <Card variant="flat" className="p-6 space-y-2">
          <div className="flex items-center gap-2 text-earth-700">
            <Award className="w-5 h-5" />
            <h4 className="text-base font-serif font-bold">Ecosystem Milestone</h4>
          </div>
          <p className="text-xs text-charcoal-600 leading-relaxed">
            Milestone Reached: <strong className="text-earth-800">{gardenState.ecosystemMilestone}</strong>.
          </p>
        </Card>
      </div>
    </div>
  );
};
