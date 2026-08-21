import React, { useState } from 'react';
import { useEco } from '../context/EcoContext';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ConsistencyHeatmap } from '../components/consistency/ConsistencyHeatmap';
import { DayDetailModal } from '../components/consistency/DayDetailModal';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ConsistencyTimeframe, ConsistencyCategoryFilter, ConsistencyDay } from '../types/consistency';
import { filterDaysByTimeframe, filterDaysByCategory } from '../services/consistencyEngine';
import { Flame, Award, ShieldCheck, TrendingDown, Sparkles } from 'lucide-react';

export const ConsistencyPage: React.FC = () => {
  const { consistencyDays, consistencyStats, consistencyInsights } = useEco();

  const [timeframe, setTimeframe] = useState<ConsistencyTimeframe>('365d');
  const [categoryFilter, setCategoryFilter] = useState<ConsistencyCategoryFilter>('all');
  const [selectedDay, setSelectedDay] = useState<ConsistencyDay | null>(null);

  const filteredByTime = filterDaysByTimeframe(consistencyDays, timeframe);
  const displayedDays = filterDaysByCategory(filteredByTime, categoryFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6">
      <SectionHeader
        eyebrow="Signature Feature"
        title="Your Environmental Rhythm"
        subtitle="Track environmental behavior consistency over 30 days, 90 days, or a full year. Driven by footprint reduction and verified actions, not app opens."
      />

      {/* METRICS STATS BAR */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card variant="flat" className="p-4 space-y-1">
          <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Current Rhythm</span>
          <span className="text-2xl font-bold text-forest-800 font-sans">{consistencyStats.currentConsistencyPct}%</span>
          <span className="text-[10px] text-charcoal-400 block">Past 30-day average</span>
        </Card>

        <Card variant="flat" className="p-4 space-y-1">
          <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Best Rhythm</span>
          <span className="text-2xl font-bold text-forest-800 font-sans">{consistencyStats.bestConsistencyPct}%</span>
          <span className="text-[10px] text-charcoal-400 block">Historical peak</span>
        </Card>

        <Card variant="flat" className="p-4 space-y-1 bg-amber-50/70 border-amber-200">
          <span className="text-[10px] uppercase font-bold text-amber-900 block flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-600" /> Active Streak
          </span>
          <span className="text-2xl font-bold text-amber-900 font-sans">{consistencyStats.currentStreakDays} Days</span>
          <span className="text-[10px] text-amber-700 block">Best: {consistencyStats.bestStreakDays} Days</span>
        </Card>

        <Card variant="flat" className="p-4 space-y-1">
          <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Days Improving</span>
          <span className="text-2xl font-bold text-forest-800 font-sans">{consistencyStats.daysImprovingCount}</span>
          <span className="text-[10px] text-charcoal-400 block">Lower than baseline</span>
        </Card>

        <Card variant="flat" className="p-4 space-y-1">
          <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Verified Days</span>
          <span className="text-2xl font-bold text-forest-800 font-sans">{consistencyStats.verifiedActionDaysCount}</span>
          <span className="text-[10px] text-charcoal-400 block">Audit proof logged</span>
        </Card>

        <Card variant="flat" className="p-4 space-y-1">
          <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Total Logged</span>
          <span className="text-2xl font-bold text-charcoal-900 font-sans">{consistencyStats.totalDaysLogged}</span>
          <span className="text-[10px] text-charcoal-400 block">Historical dataset</span>
        </Card>
      </div>

      {/* HEATMAP visualizer */}
      <ConsistencyHeatmap
        days={displayedDays}
        timeframe={timeframe}
        onTimeframeChange={setTimeframe}
        categoryFilter={categoryFilter}
        onCategoryFilterChange={setCategoryFilter}
        onSelectDay={setSelectedDay}
      />

      {/* DETERMINISTIC DATA-DRIVEN INSIGHTS */}
      <div className="space-y-4">
        <h3 className="text-xl font-serif font-bold text-charcoal-900">Deterministic Environmental Insights</h3>
        <p className="text-xs text-charcoal-500">Derived strictly from your actual historical footprint & commute logs.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {consistencyInsights.map(ins => (
            <Card key={ins.id} variant="default" className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant={ins.category === 'strength' ? 'forest' : ins.category === 'opportunity' ? 'earth' : 'sage'} size="sm">
                  {ins.category}
                </Badge>
                <Sparkles className="w-4 h-4 text-forest-600" />
              </div>
              <h4 className="text-base font-serif font-bold text-charcoal-900">{ins.title}</h4>
              <p className="text-xs text-charcoal-600 leading-relaxed font-sans">{ins.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* DAY DETAIL MODAL */}
      <DayDetailModal
        day={selectedDay}
        isOpen={selectedDay !== null}
        onClose={() => setSelectedDay(null)}
      />
    </div>
  );
};
