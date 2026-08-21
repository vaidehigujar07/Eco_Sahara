import React, { useState } from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { CarbonValue } from '../components/ui/CarbonValue';
import { ConfidenceBadge } from '../components/ui/ConfidenceBadge';
import { CarbonEquivalentCard } from '../components/ui/CarbonEquivalentCard';
import { Tabs } from '../components/ui/Tabs';
import { Sparkles, ArrowRight, Info, CheckCircle2, Sliders } from 'lucide-react';

export const WhatIfPage: React.FC = () => {
  const [category, setCategory] = useState<string>('transport');
  const [distanceKm, setDistanceKm] = useState<number>(18);
  const [frequencyPerWeek, setFrequencyPerWeek] = useState<number>(5);

  const categories = [
    { id: 'transport', label: 'Transportation' },
    { id: 'energy', label: 'Energy & Cooling' },
    { id: 'food', label: 'Food & Diet' },
    { id: 'shopping', label: 'Shopping' },
  ];

  // Deterministic calculation formulas
  let baselineTitle = 'Solo Petrol Car Drive';
  let proposedTitle = 'Pune Metro Transit';
  let baselineKgPerTrip = Number((distanceKm * 0.192).toFixed(2));
  let proposedKgPerTrip = Number((distanceKm * 0.028).toFixed(2));

  if (category === 'energy') {
    baselineTitle = 'AC Thermostat at 18°C (8 hrs)';
    proposedTitle = 'AC Thermostat set to 24°C';
    baselineKgPerTrip = 5.2;
    proposedKgPerTrip = 2.1;
  } else if (category === 'food') {
    baselineTitle = 'High-Impact Meat Meal';
    proposedTitle = 'Plant-Rich Regional Meal';
    baselineKgPerTrip = 3.6;
    proposedKgPerTrip = 0.9;
  } else if (category === 'shopping') {
    baselineTitle = 'Fast Fashion / Goods Purchase';
    proposedTitle = 'Repaired / Second-Hand Choice';
    baselineKgPerTrip = 8.5;
    proposedKgPerTrip = 1.2;
  }

  const savingsPerTripKg = Number((baselineKgPerTrip - proposedKgPerTrip).toFixed(2));
  const weeklySavingsKg = Number((savingsPerTripKg * frequencyPerWeek).toFixed(2));
  const monthlySavingsKg = Number((weeklySavingsKg * 4.33).toFixed(2));
  const annualSavingsKg = Number((weeklySavingsKg * 52).toFixed(2));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6">
      <SectionHeader
        eyebrow="Decision Intelligence"
        title="What-If Scenario Simulator"
        subtitle="Compare hypothetical lifestyle choices and project your potential weekly, monthly, and annual CO₂e footprint reductions."
      />

      <Tabs tabs={categories} activeTab={category} onChange={setCategory} />

      {/* Scenario Controls & Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Parameter Controls */}
        <Card variant="default" className="lg:col-span-5 p-6 space-y-6 bg-sand-50/70 border-sand-300">
          <div className="flex items-center gap-2 border-b border-sand-300 pb-3">
            <Sliders className="w-5 h-5 text-forest-700" />
            <h3 className="text-lg font-serif font-bold text-charcoal-900">Adjust Scenario Parameters</h3>
          </div>

          {category === 'transport' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-charcoal-700">
                  <span>Roundtrip Distance (km):</span>
                  <span className="text-forest-800">{distanceKm} km</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  value={distanceKm}
                  onChange={e => setDistanceKm(Number(e.target.value))}
                  className="w-full accent-forest-700 cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-charcoal-700">
                  <span>Frequency per Week:</span>
                  <span className="text-forest-800">{frequencyPerWeek} days / week</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="7"
                  value={frequencyPerWeek}
                  onChange={e => setFrequencyPerWeek(Number(e.target.value))}
                  className="w-full accent-forest-700 cursor-pointer"
                />
              </div>
            </div>
          )}

          {category !== 'transport' && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-charcoal-700">
                <span>Frequency per Week:</span>
                <span className="text-forest-800">{frequencyPerWeek} times / week</span>
              </div>
              <input
                type="range"
                min="1"
                max="7"
                value={frequencyPerWeek}
                onChange={e => setFrequencyPerWeek(Number(e.target.value))}
                className="w-full accent-forest-700 cursor-pointer"
              />
            </div>
          )}

          <div className="p-4 bg-white rounded-2xl border border-sand-300 space-y-2 text-xs text-charcoal-600">
            <span className="font-bold text-charcoal-900 block">Current Choices Under Comparison:</span>
            <div className="flex justify-between">
              <span>Baseline:</span>
              <strong className="text-earth-700">{baselineTitle}</strong>
            </div>
            <div className="flex justify-between">
              <span>Proposed:</span>
              <strong className="text-forest-700">{proposedTitle}</strong>
            </div>
          </div>
        </Card>

        {/* Right Comparison Results */}
        <div className="lg:col-span-7 space-y-6">
          <Card variant="default" className="p-6 space-y-6 border-2 border-forest-300">
            <div className="flex items-center justify-between border-b border-sand-200 pb-3">
              <Badge variant="forest" size="sm">Deterministic Comparison</Badge>
              <ConfidenceBadge confidence="High" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-earth-50 rounded-2xl border border-earth-200">
                <span className="text-xs font-bold uppercase tracking-wider text-earth-800 block mb-1">
                  {baselineTitle}
                </span>
                <CarbonValue valueKg={baselineKgPerTrip} size="lg" />
                <span className="text-[10px] text-earth-700 block mt-1">per trip / choice</span>
              </div>

              <div className="p-4 bg-forest-50 rounded-2xl border border-forest-200">
                <span className="text-xs font-bold uppercase tracking-wider text-forest-800 block mb-1">
                  {proposedTitle}
                </span>
                <CarbonValue valueKg={proposedKgPerTrip} size="lg" />
                <span className="text-[10px] text-forest-700 block mt-1">per trip / choice</span>
              </div>
            </div>

            {/* Projected Impact Periods */}
            <div className="grid grid-cols-3 gap-3 p-4 bg-sand-100/80 rounded-2xl border border-sand-300 text-center">
              <div>
                <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Weekly Savings</span>
                <span className="text-base font-bold text-forest-800">{weeklySavingsKg} kg CO₂e</span>
              </div>
              <div className="border-x border-sand-300">
                <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Monthly Savings</span>
                <span className="text-base font-bold text-forest-800">{monthlySavingsKg} kg CO₂e</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Annual Savings</span>
                <span className="text-base font-bold text-forest-800">{annualSavingsKg} kg CO₂e</span>
              </div>
            </div>

            {/* How We Calculate This */}
            <div className="p-4 bg-sand-50 rounded-2xl border border-sand-200 text-xs text-charcoal-600 space-y-1.5">
              <span className="font-bold flex items-center gap-1.5 text-charcoal-900">
                <Info className="w-4 h-4 text-forest-700" /> How We Calculate This
              </span>
              <p>
                Calculated conservatively using IPCC 2023 lifecycle emission factors and Pune grid baseline standards.
              </p>
            </div>
          </Card>

          {/* Carbon Equivalent Visualization */}
          <CarbonEquivalentCard valueKg={annualSavingsKg} title="Annual Savings Human Equivalents" />
        </div>
      </div>
    </div>
  );
};
