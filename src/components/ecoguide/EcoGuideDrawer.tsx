import React, { useState } from 'react';
import { useEco } from '../../context/EcoContext';
import { answerEcoGuideQuery, EcoGuideQueryResponse } from '../../services/ecoGuideEngine';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Sparkles, X, Compass, ShieldCheck, ArrowRight, Info, CheckCircle2 } from 'lucide-react';

export interface EcoGuideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EcoGuideDrawer: React.FC<EcoGuideDrawerProps> = ({ isOpen, onClose }) => {
  const { user, summary, gardenState, consistencyStats, consistencyInsights, verifiedActions, setCurrentPage } = useEco();
  const [selectedQueryKey, setSelectedQueryKey] = useState<string>('what_improve_first');

  if (!isOpen) return null;

  const queryResponse: EcoGuideQueryResponse = answerEcoGuideQuery(
    selectedQueryKey,
    user,
    summary,
    gardenState,
    consistencyStats,
    consistencyInsights,
    verifiedActions
  );

  const queryChips = [
    { id: 'what_improve_first', label: 'What should I improve first?' },
    { id: 'why_change', label: 'Why did my footprint change?' },
    { id: 'why_metro_greener', label: 'Why is Pune Metro greener?' },
    { id: 'what_carbon_leak', label: 'What is my biggest carbon leak?' },
    { id: 'what_project_supported', label: 'What project am I supporting?' },
    { id: 'what_rhythm_streak', label: 'What is my rhythm & streak?' },
  ];

  const handleActionRedirect = () => {
    onClose();
    if (queryResponse.recommendedActionId) {
      setCurrentPage('actions');
    } else {
      setCurrentPage('ecoroute');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-sand-50 border-l border-sand-300 shadow-floating flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 bg-sand-100 border-b border-sand-300 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-forest-700 text-sand-50 rounded-2xl">
                <Sparkles className="w-5 h-5 text-sage-200" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-charcoal-900 leading-none">EcoGuide Assistant</h3>
                <span className="text-[10px] uppercase font-bold text-forest-700 tracking-wider">
                  Grounded Intelligence • AI Explains, State Calculates
                </span>
              </div>
            </div>
            <button onClick={onClose} className="p-2 text-charcoal-400 hover:text-charcoal-800 rounded-xl" aria-label="Close drawer">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            {/* Query Chips Selector */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block">
                Select Structured Query:
              </span>
              <div className="flex flex-wrap gap-2">
                {queryChips.map(chip => (
                  <button
                    key={chip.id}
                    onClick={() => setSelectedQueryKey(chip.id)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                      selectedQueryKey === chip.id
                        ? 'bg-forest-700 text-sand-50 shadow-subtle'
                        : 'bg-white text-charcoal-700 hover:bg-sand-200 border border-sand-300'
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Answer Display */}
            <Card variant="default" className="p-6 space-y-4 bg-white border-2 border-forest-300">
              <div className="space-y-1">
                <Badge variant="forest" size="sm">
                  Grounded Response
                </Badge>
                <h4 className="text-lg font-serif font-bold text-charcoal-900 leading-tight">
                  {queryResponse.headline}
                </h4>
              </div>

              <p className="text-xs text-charcoal-700 leading-relaxed font-sans">
                {queryResponse.answer}
              </p>

              {/* Grounded Fact Cards */}
              <div className="pt-2 space-y-2 border-t border-sand-200">
                <span className="text-[10px] uppercase font-bold text-charcoal-400 block">
                  Grounding Data Facts:
                </span>
                {queryResponse.groundedFacts.map((fact, idx) => (
                  <div key={idx} className="p-2.5 bg-sand-50 rounded-xl border border-sand-200 text-xs flex justify-between">
                    <span className="text-charcoal-600 font-medium">{fact.label}:</span>
                    <strong className="text-forest-800">{fact.value}</strong>
                  </div>
                ))}
              </div>

              {queryResponse.recommendedActionId && (
                <div className="pt-3">
                  <Button
                    variant="primary"
                    size="sm"
                    fullWidth
                    onClick={handleActionRedirect}
                    icon={<ArrowRight className="w-4 h-4 text-sage-200" />}
                    iconPosition="right"
                  >
                    Take Action Now
                  </Button>
                </div>
              )}
            </Card>

            {/* AI Explains, Deterministic Calculates Transparency Disclaimer */}
            <div className="p-4 bg-sage-50 rounded-2xl border border-sage-200 text-xs text-forest-900 space-y-1">
              <span className="font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-forest-700" /> Data Grounding Guarantee
              </span>
              <p className="text-[11px] leading-relaxed">
                EcoGuide only explains verified application state metrics computed by pure deterministic equations. It never fabricates carbon statistics.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-sand-100 border-t border-sand-300 text-center text-xs text-charcoal-500">
            EcoGuide Climate Assistant • Powered by Eco Sahara Deterministic State
          </div>
        </div>
      </div>
    </div>
  );
};
