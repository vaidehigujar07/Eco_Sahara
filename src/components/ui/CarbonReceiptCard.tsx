import React, { useState } from 'react';
import { UserFootprintSummary, CarbonDataState } from '../../types/carbon';
import { Card } from './Card';
import { CarbonValue } from './CarbonValue';
import { Badge } from './Badge';
import { ConfidenceBadge } from './ConfidenceBadge';
import { Tabs } from './Tabs';
import { FileText, CheckCircle2, ShieldCheck, Sparkles, Printer, Download } from 'lucide-react';
import { calculateCarbonEquivalents } from '../../services/equivalentsEngine';

export interface CarbonReceiptCardProps {
  summary: UserFootprintSummary;
  dataState?: CarbonDataState;
  userName?: string;
  cityName?: string;
}

export const CarbonReceiptCard: React.FC<CarbonReceiptCardProps> = ({
  summary,
  dataState = 'VERIFIED',
  userName = 'EcoSahara Explorer',
  cityName = 'Pune',
}) => {
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');

  const multiplier = period === 'daily' ? 1 : period === 'weekly' ? 7 : 30;
  const periodLabel = period === 'daily' ? 'Daily' : period === 'weekly' ? 'Weekly (7 Days)' : 'Monthly (30 Days)';

  const totalKg = Number((summary.todayKg * multiplier).toFixed(1));
  const targetKg = Number((summary.personalTargetKg * multiplier).toFixed(1));
  const remainingKg = Number((summary.remainingCapacityKg * multiplier).toFixed(1));
  const savedKg = Number((summary.carbonSavedTodayKg * multiplier).toFixed(1));

  const periodTabs = [
    { id: 'daily', label: 'Daily Statement' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'monthly', label: 'Monthly' },
  ];

  const equivalents = calculateCarbonEquivalents(savedKg);
  const primaryEquiv = equivalents[0]; // Native trees

  return (
    <Card variant="default" className="p-6 sm:p-8 bg-gradient-to-b from-sand-50 via-white to-sand-50 border-2 border-forest-300 shadow-card font-sans space-y-6">
      {/* Header Statement Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sand-300 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="forest" size="sm">
              Official Statement
            </Badge>
            <Badge variant={dataState === 'VERIFIED' ? 'success' : 'sage'} size="sm">
              {dataState}
            </Badge>
          </div>
          <h3 className="text-2xl font-serif font-bold text-charcoal-900">Carbon Receipt & Impact Statement</h3>
          <span className="text-xs text-charcoal-500 font-medium block">
            Steward: <strong>{userName}</strong> • Region: <strong>{cityName}, Maharashtra</strong>
          </span>
        </div>

        <Tabs tabs={periodTabs} activeTab={period} onChange={p => setPeriod(p as any)} />
      </div>

      {/* Receipt Watermark Line */}
      <div className="p-4 bg-white rounded-2xl border-2 border-dashed border-sand-300 space-y-4 font-mono text-xs text-charcoal-800 shadow-inner">
        <div className="flex justify-between border-b border-sand-200 pb-2 text-[11px]">
          <span className="font-bold text-forest-900">ECO SAHARA RECEIPT #{Date.now().toString().slice(-6)}</span>
          <span className="text-charcoal-500">{periodLabel} • {new Date().toLocaleDateString('en-IN')}</span>
        </div>

        {/* Itemized Sector Table */}
        <div className="space-y-2 font-sans">
          {summary.sectors.map(sec => {
            const secAmount = Number((sec.amountKg * multiplier).toFixed(1));
            return (
              <div key={sec.category} className="flex justify-between items-center text-xs py-1 border-b border-sand-100">
                <span className="font-medium text-charcoal-800">{sec.label}</span>
                <span className="font-bold text-charcoal-900">{secAmount} kg CO₂e ({sec.percentage}%)</span>
              </div>
            );
          })}
        </div>

        {/* Receipt Totals */}
        <div className="pt-2 space-y-1.5 font-sans border-t-2 border-sand-300">
          <div className="flex justify-between items-baseline font-bold text-sm text-charcoal-900">
            <span>TOTAL FOOTPRINT ({periodLabel}):</span>
            <CarbonValue valueKg={totalKg} size="md" />
          </div>

          <div className="flex justify-between text-xs font-semibold text-charcoal-600">
            <span>Personal Target Limit:</span>
            <span>{targetKg} kg CO₂e</span>
          </div>

          <div className="flex justify-between text-xs font-bold text-forest-800">
            <span>Verified Savings Today:</span>
            <span>+{savedKg} kg CO₂e</span>
          </div>

          <div className="flex justify-between text-xs font-bold text-water-700">
            <span>Remaining Buffer Capacity:</span>
            <span>{remainingKg} kg CO₂e</span>
          </div>
        </div>

        {/* Primary Equivalent Framing */}
        <div className="p-3 bg-sage-50 rounded-xl text-xs font-sans text-forest-900 space-y-1">
          <span className="font-bold uppercase text-[10px] text-forest-700 block">Human Impact Equivalent:</span>
          <p className="italic">"{primaryEquiv.approximatePhrase}"</p>
        </div>
      </div>

      {/* Statement Footer Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-sand-200 text-xs text-charcoal-500">
        <ConfidenceBadge confidence="High" sourceText="CEA India Grid & IPCC 2023 Guidelines" />
        <span className="italic">100% Deterministic Science • Zero AI Speculation</span>
      </div>
    </Card>
  );
};
