import React, { useState } from 'react';
import { useEco } from '../context/EcoContext';
import { CarbonBudgetCard } from '../components/ui/CarbonBudgetCard';
import { CarbonEquivalentCard } from '../components/ui/CarbonEquivalentCard';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SectionHeader } from '../components/ui/SectionHeader';
import { CarbonValue } from '../components/ui/CarbonValue';
import { CategoryBreakdown } from '../components/footprint/CategoryBreakdown';
import { LeakCard } from '../components/footprint/LeakCard';
import { IsometricGarden } from '../components/garden/IsometricGarden';
import { ActionCard } from '../components/actions/ActionCard';
import { VerificationModal } from '../components/actions/VerificationModal';
import { ConsistencyHeatmap } from '../components/consistency/ConsistencyHeatmap';
import { DayDetailModal } from '../components/consistency/DayDetailModal';
import { ACTION_CATALOG } from '../data/actionCatalog';
import { Action } from '../types/actions';
import { ConsistencyDay } from '../types/consistency';
import { filterDaysByTimeframe } from '../services/consistencyEngine';
import {
  BarChart2,
  ShieldCheck,
  Zap,
  ArrowRight,
  Flame,
  TreePine,
  Sparkles,
  Sliders,
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const {
    summary,
    user,
    gardenState,
    consistencyDays,
    consistencyStats,
    verifiedActions,
    verifyAction,
    setCurrentPage,
  } = useEco();

  const [selectedActionForVerification, setSelectedActionForVerification] = useState<Action | null>(null);
  const [selectedDay, setSelectedDay] = useState<ConsistencyDay | null>(null);

  const handleOpenVerifyModal = (action: Action) => {
    setSelectedActionForVerification(action);
  };

  const handleConfirmVerification = (action: Action, note: string, image?: string) => {
    verifyAction(action, note, image);
  };

  const verifiedTodayIds = verifiedActions.map(a => a.actionId);
  const previewHeatmapDays = filterDaysByTimeframe(consistencyDays, '30d');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6">
      {/* HEADER GREETING BANNER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-sand-300 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="forest" size="sm">
              Pune District Baseline
            </Badge>
            <span className="text-xs font-semibold text-charcoal-500">
              Household of {user.householdSize} • Top {user.impactRankPercentile}% Efficiency
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 tracking-tight">
            Welcome back, {user.name}
          </h1>
          <p className="text-sm text-charcoal-600 font-sans mt-1">
            Here is your daily environmental intelligence snapshot for Pune, Maharashtra.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentPage('consistency')}
            className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-2xl text-xs font-bold text-amber-900 shadow-subtle hover:bg-amber-100 transition-colors"
          >
            <Flame className="w-4 h-4 text-amber-600" />
            <span>{consistencyStats.currentStreakDays} Day Consistency Streak</span>
          </button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage('whatif')}
            icon={<Sliders className="w-4 h-4 text-forest-700" />}
          >
            What-If Simulator
          </Button>
        </div>
      </div>

      {/* PROMINENT CARBON BUDGET CARD */}
      <CarbonBudgetCard budget={summary.budget} dataState={summary.dataState} />

      {/* HUMAN CARBON EQUIVALENTS ENGINE */}
      <CarbonEquivalentCard valueKg={summary.totalSavedCumulativeKg} title="Your Saved Impact Equivalents" />

      {/* ENVIRONMENTAL RHYTHM PREVIEW */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Badge variant="sage" size="sm">Environmental Rhythm</Badge>
            <h3 className="text-xl font-serif font-bold text-charcoal-900">30-Day Consistency Preview</h3>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setCurrentPage('consistency')}>
            View Full 365-Day Rhythm →
          </Button>
        </div>

        <ConsistencyHeatmap
          days={previewHeatmapDays}
          timeframe="30d"
          onTimeframeChange={() => {}}
          categoryFilter="all"
          onCategoryFilterChange={() => {}}
          onSelectDay={setSelectedDay}
        />
      </div>

      {/* SECTOR BREAKDOWN & COMPASSIONATE LEAKS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <CategoryBreakdown sectors={summary.sectors} />
        </div>

        <div className="lg:col-span-5 space-y-6">
          <Card variant="default" className="p-6 space-y-4 bg-white border-2 border-forest-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                Primary Contributor
              </span>
              <Badge variant="forest" size="sm">
                {summary.biggestContributor.percentage}% of Total
              </Badge>
            </div>

            <div className="space-y-1">
              <h4 className="text-xl font-serif font-bold text-charcoal-900">
                {summary.biggestContributor.label}
              </h4>
              <p className="text-xs text-charcoal-600">
                {summary.biggestContributor.primaryContributor}
              </p>
            </div>

            <div className="p-3 bg-sand-100 rounded-xl flex items-center justify-between text-xs font-bold text-charcoal-800">
              <span>Emits Daily:</span>
              <CarbonValue valueKg={summary.biggestContributor.amountKg} size="sm" />
            </div>
          </Card>

          {summary.biggestOpportunity && (
            <LeakCard
              leak={summary.biggestOpportunity}
              onRemedy={() => setCurrentPage('ecoroute')}
            />
          )}

          <Card variant="flat" className="p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-800">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Impact Calculation Confidence</span>
            </div>
            <p className="text-xs text-charcoal-600 leading-relaxed">
              Calculated using pure deterministic CEA India Grid and IPCC equations. No non-deterministic AI calculations used.
            </p>
            <Button variant="ghost" size="sm" onClick={() => setCurrentPage('footprint')}>
              Inspect Methodology & Sources →
            </Button>
          </Card>
        </div>
      </div>

      {/* REALISTIC MICRO-ACTIONS */}
      <div className="space-y-6 pt-4">
        <SectionHeader
          eyebrow="Realistic Micro-Actions"
          title="What You Can Do Today"
          subtitle="Select and verify realistic micro-actions to reduce your footprint and nourish your ecosystem."
          action={
            <Button variant="outline" size="sm" onClick={() => setCurrentPage('actions')}>
              View All Actions ({ACTION_CATALOG.length})
            </Button>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {ACTION_CATALOG.slice(0, 3).map(action => (
            <ActionCard
              key={action.id}
              action={action}
              onVerify={handleOpenVerifyModal}
              isVerifiedToday={verifiedTodayIds.includes(action.id)}
            />
          ))}
        </div>
      </div>

      {/* MY GARDEN ISOMETRIC SANCTUARY */}
      <div className="pt-4">
        <IsometricGarden gardenState={gardenState} />
      </div>

      {/* Action Verification Modal */}
      <VerificationModal
        action={selectedActionForVerification}
        isOpen={selectedActionForVerification !== null}
        onClose={() => setSelectedActionForVerification(null)}
        onConfirmVerification={handleConfirmVerification}
      />

      {/* Day Detail Modal */}
      <DayDetailModal
        day={selectedDay}
        isOpen={selectedDay !== null}
        onClose={() => setSelectedDay(null)}
      />
    </div>
  );
};
