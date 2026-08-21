import React, { useState } from 'react';
import { RouteOption, TransportMode } from '../../types/routes';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { CarbonValue } from '../ui/CarbonValue';
import { MapPin, Navigation, Car, Zap, Train, Bike, Check, ShieldCheck, AlertCircle } from 'lucide-react';
import { useEco } from '../../context/EcoContext';

export const RoutePlanner: React.FC = () => {
  const { showToast, verifyAction } = useEco();
  const [origin, setOrigin] = useState('Kothrud, Pune');
  const [destination, setDestination] = useState('Magarpatta City, Pune');
  const [distanceKm, setDistanceKm] = useState(18.5);

  const routeOptions: RouteOption[] = [
    {
      mode: 'metro',
      modeLabel: 'Pune Metro (Line 2)',
      distanceKm: distanceKm,
      durationMins: 32,
      carbonEmittedKg: 0.52,
      costInr: 35,
      isRecommended: true,
      carbonSavedVsBaselineKg: 3.03,
      badge: 'Lowest Emission',
    },
    {
      mode: 'electric_auto',
      modeLabel: 'E-Auto / Shared EV',
      distanceKm: distanceKm,
      durationMins: 42,
      carbonEmittedKg: 1.31,
      costInr: 120,
      isRecommended: false,
      carbonSavedVsBaselineKg: 2.24,
      badge: 'Zero Tailpipe',
    },
    {
      mode: 'cycle',
      modeLabel: 'Bicycle / E-Bike',
      distanceKm: distanceKm,
      durationMins: 55,
      carbonEmittedKg: 0.0,
      costInr: 0,
      caloriesBurned: 420,
      isRecommended: false,
      carbonSavedVsBaselineKg: 3.55,
      badge: 'Zero Emission',
    },
    {
      mode: 'petrol_car',
      modeLabel: 'Solo Petrol Car (Baseline)',
      distanceKm: distanceKm,
      durationMins: 48,
      carbonEmittedKg: 3.55,
      costInr: 280,
      isRecommended: false,
      carbonSavedVsBaselineKg: 0.0,
      leakWarning: 'Leaks 3.55 kg CO₂e in peak Pune traffic',
    },
  ];

  const getModeIcon = (mode: TransportMode) => {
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
      showToast(`Selected ${opt.modeLabel}! Saved ${opt.carbonSavedVsBaselineKg} kg CO₂e vs driving solo.`, 'success');
    }
  };

  return (
    <div className="space-y-8">
      {/* Route Query Inputs */}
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

      {/* Route Options Comparison List */}
      <div className="space-y-4">
        <h4 className="text-sm font-bold uppercase tracking-wider text-charcoal-500">
          Available Low-Carbon Commute Routes ({distanceKm} km)
        </h4>

        <div className="grid grid-cols-1 gap-4">
          {routeOptions.map(opt => (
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
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold text-charcoal-900">{opt.modeLabel}</h4>
                      {opt.badge && (
                        <Badge variant={opt.isRecommended ? 'forest' : 'sage'} size="sm">
                          {opt.badge}
                        </Badge>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-charcoal-600">
                      <span>Time: <strong>{opt.durationMins} mins</strong></span>
                      <span>•</span>
                      <span>Cost: <strong>₹{opt.costInr}</strong></span>
                      {opt.caloriesBurned && (
                        <>
                          <span>•</span>
                          <span className="text-emerald-700 font-bold">{opt.caloriesBurned} kcal burned</span>
                        </>
                      )}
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
          ))}
        </div>
      </div>
    </div>
  );
};
