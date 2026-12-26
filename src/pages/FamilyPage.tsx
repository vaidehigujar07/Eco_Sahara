import React from 'react';
import { useEco } from '../context/EcoContext';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { CarbonValue } from '../components/ui/CarbonValue';
import { Users, ShieldCheck, Heart, Sparkles, AlertCircle, Sun } from 'lucide-react';

export const FamilyPage: React.FC = () => {
  const { user, summary, toggleFamilyMode, setCurrentPage } = useEco();

  const familyMembers = [
    { name: 'EcoSahara Explorer (You)', role: 'Primary Steward', savedKg: 64.2, status: 'Active', growthContrib: 'Pune Metro Transit' },
    { name: 'Priya Sharma', role: 'Co-Steward', savedKg: 42.1, status: 'Active', growthContrib: 'AC 24°C Thermostat' },
    { name: 'Rohan Sharma', role: 'Student Member', savedKg: 21.4, status: 'Active', growthContrib: 'Bicycle Commute' },
    { name: 'Sunita Sharma', role: 'Senior Member', savedKg: 14.8, status: 'Active', growthContrib: 'Home Composting' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-6">
      <SectionHeader
        eyebrow="Household Carbon Pooling"
        title="Family Carbon Allocation & Growth"
        subtitle="Manage shared household energy limits, pool rooftop solar savings, and build joint environmental consistency."
      />

      <Card variant="default" className="p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sand-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-forest-100 text-forest-800 rounded-2xl">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-charcoal-900">Sharma Family Household (Pune)</h3>
              <span className="text-xs text-charcoal-500">4 Active Members • Target Capacity: 30.0 kg CO₂e / day</span>
            </div>
          </div>

          <Button variant={user.isFamilyMode ? 'primary' : 'outline'} size="sm" onClick={toggleFamilyMode}>
            {user.isFamilyMode ? 'Family Allocation Active' : 'Enable Family Allocation'}
          </Button>
        </div>

        {/* SHARED SOLAR POOLING CARD */}
        <div className="p-5 bg-sand-100/80 rounded-2xl border border-sand-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-forest-800 flex items-center gap-1.5">
              <Sun className="w-4 h-4 text-amber-600" /> Shared Rooftop Solar Micro-Grid Pooling
            </span>
            <p className="text-xs text-charcoal-600">
              Rooftop solar generation offsets household MSEDCL grid electricity across all 4 family members.
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="text-xs text-charcoal-500 font-medium block">Pooled Solar Offset</span>
            <span className="text-lg font-bold text-forest-800">14.2 kWh / day</span>
          </div>
        </div>

        {/* SECTION 1: OUR GROWTH (POSITIVE COLLABORATION) */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-forest-700" />
            <h4 className="text-lg font-serif font-bold text-charcoal-900">OUR GROWTH</h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {familyMembers.map((m, idx) => (
              <div key={idx} className="p-4 bg-white rounded-2xl border border-sand-300 flex items-center justify-between shadow-subtle">
                <div className="space-y-0.5">
                  <span className="font-bold text-charcoal-900 text-sm block">{m.name}</span>
                  <span className="text-xs text-charcoal-500">{m.role} • {m.growthContrib}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-forest-800">+{m.savedKg} kg saved</span>
                  <Badge variant="forest" size="sm" className="mt-1 block">Active</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: AREAS NEEDING ATTENTION (NON-SHAMING OPPORTUNITIES) */}
        <div className="space-y-4 pt-4 border-t border-sand-200">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-earth-600" />
            <h4 className="text-lg font-serif font-bold text-charcoal-900">NEEDS ATTENTION</h4>
          </div>

          <div className="p-5 bg-earth-50/60 rounded-2xl border border-earth-200 text-xs text-earth-900 space-y-2">
            <span className="font-bold block">Weekend Household Energy Opportunity</span>
            <p className="leading-relaxed">
              Household energy consumption increases on weekend evenings during peak air conditioning hours. Adjusting bedroom AC thermostats to 24°C provides ideal comfort while saving up to 4.2 kg CO₂e per weekend across the family.
            </p>
            <div className="pt-2">
              <Button variant="earth" size="sm" onClick={() => setCurrentPage('actions')}>
                Explore Family Energy Action
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
