import React, { useState } from 'react';
import { useEco } from '../context/EcoContext';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { CarbonValue } from '../components/ui/CarbonValue';
import { searchEcoRoutes, getCarbonLensClassification, RouteSearchResult } from '../services/routeService';
import { RouteOption } from '../types/routes';
import { MapPin, Navigation, Compass, Check, ShieldCheck, AlertCircle, Train, Zap, Bike, Car } from 'lucide-react';

export const EcoRoutePage: React.FC = () => {
  const { showToast, verifyAction } = useEco();

  const [origin, setOrigin] = useState('Kothrud, Pune');
  const [destination, setDestination] = useState('Magarpatta City, Pune');
  const [distanceKm, setDistanceKm] = useState(18.5);

  const searchResult: RouteSearchResult = searchEcoRoutes({ origin, destination, distanceKm });

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case 'metro':
        return <Train className="w-5 h-5 text-forest-700" />;
      case 'electric_auto':
        return <Zap className="w-5 h-5 text-sage-600" />;
      case 'cycle':
        return <Bike className="w-5 h-5 text-emerald-700" />;
      default:
        return <Car className="w-5 h-5 text-earth-500" />;
    }
  };

  const handleSelectRoute = (opt: RouteOption) => {
    if (opt.carbonSavedVsBaselineKg > 0) {
      showToast(`Selected ${opt.modeLabel}! Saved ${opt.carbonSavedVsBaselineKg} kg CO₂e vs driving solo. Recorded to history.`, 'success');
    } else {
      showToast(`Selected ${opt.modeLabel} baseline route.`, 'info');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-6">
      <SectionHeader
        eyebrow="Low-Carbon Mobility"
        title="EcoRoute Mobility Planner & Carbon Lens"
        subtitle="Multi-modal transit optimization across Pune. Compare routes via exact carbon lens ratings, distance, transit time, and cost."
      />

      {/* Provider Abstraction Badge */}
      <div className="flex items-center justify-between bg-sand-200/80 px-4 py-2 rounded-2xl border border-sand-300 text-xs">
        <span className="font-semibold text-charcoal-700">Provider Adapter: {searchResult.providerName}</span>
        <Badge variant="sage" size="sm">DEMO / SIMULATED ROUTE</Badge>
      </div>

      {/* Query Bar */}
      <Card variant="default" className="bg-sand-50/70 border-sand-300">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="flex-1 w-full space-y-1">
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-600">Origin</label>
            <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl border border-sand-300">
              <MapPin className="w-4 h-4 text-forest-700 shrink-0" />
              <input
                type="text"
                value={origin}
                onChange={e => setOrigin(e.target.value)}
                className="w-full text-sm font-semibold bg-transparent focus:outline-none text-charcoal-900"
              />
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center p-2 rounded-full bg-sand-200 text-charcoal-500">
            <Navigation className="w-4 h-4" />
          </div>

          <div className="flex-1 w-full space-y-1">
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-600">Destination</label>
            <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl border border-sand-300">
              <MapPin className="w-4 h-4 text-earth-500 shrink-0" />
              <input
                type="text"
                value={destination}
                onChange={e => setDestination(e.target.value)}
                className="w-full text-sm font-semibold bg-transparent focus:outline-none text-charcoal-900"
              />
            </div>
          </div>

          <div className="w-full md:w-36 space-y-1">
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-600">Distance (km)</label>
            <input
              type="number"
              value={distanceKm}
              onChange={e => setDistanceKm(Number(e.target.value))}
              className="w-full px-3 py-2 bg-white rounded-xl border border-sand-300 text-sm font-semibold text-charcoal-900 focus:outline-none"
            />
          </div>
        </div>
      </Card>

      {/* Carbon Lens Route Cards */}
      <div className="space-y-4">
        <h4 className="text-sm font-bold uppercase tracking-wider text-charcoal-500">
          Available Commute Options ({distanceKm} km)
        </h4>

        <div className="grid grid-cols-1 gap-4">
          {searchResult.allRoutes.map(opt => {
            const lens = getCarbonLensClassification(opt.carbonEmittedKg);

            return (
              <Card
                key={opt.mode}
                variant={opt.isRecommended ? 'default' : 'flat'}
                className={`p-5 transition-all ${
                  opt.isRecommended ? 'border-2 border-forest-600 bg-white shadow-card' : ''
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-sand-100 rounded-2xl border border-sand-300 shrink-0">
                      {getModeIcon(opt.mode)}
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-base font-bold text-charcoal-900">{opt.modeLabel}</h4>
                        {opt.badge && (
                          <Badge variant={opt.isRecommended ? 'forest' : 'sage'} size="sm">
                            {opt.badge}
                          </Badge>
                        )}
                        {/* Carbon Lens Pill */}
                        <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border ${lens.bgClass} ${lens.borderClass} ${lens.textClass}`}>
                          Carbon Lens: {lens.label}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-charcoal-600">
                        <span>Distance: <strong>{opt.distanceKm} km</strong></span>
                        <span>•</span>
                        <span>Time: <strong>{opt.durationMins} mins</strong></span>
                        <span>•</span>
                        <span>Cost: <strong>₹{opt.costInr}</strong></span>
                      </div>

                      {opt.leakWarning && (
                        <div className="flex items-center gap-1 text-xs text-earth-600 font-medium pt-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{opt.leakWarning}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-3 sm:pt-0 border-sand-200">
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-charcoal-400 block">Carbon Emitted</span>
                      <CarbonValue valueKg={opt.carbonEmittedKg} size="md" />
                      {opt.carbonSavedVsBaselineKg > 0 && (
                        <span className="text-[11px] font-bold text-forest-700 block">
                          Saves {opt.carbonSavedVsBaselineKg} kg CO₂e
                        </span>
                      )}
                    </div>

                    <Button
                      variant={opt.isRecommended ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => handleSelectRoute(opt)}
                      icon={<Check className="w-4 h-4" />}
                    >
                      Select Route
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};
