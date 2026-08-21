import React from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { GOVT_SCHEMES } from '../data/govtSchemes';
import { ExternalLink, CheckCircle2, Zap, Info } from 'lucide-react';

export const GovtSchemesPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-6">
      <SectionHeader
        eyebrow="Financial Incentives"
        title="Government Green Scheme Advisor"
        subtitle="Intelligent matching for national and Maharashtra state green subsidies, solar rooftop incentives, and EV rebates."
      />

      <div className="flex items-center justify-between bg-sand-200/80 px-4 py-2 rounded-2xl border border-sand-300 text-xs">
        <span className="font-semibold text-charcoal-700">Matched for Pune, Maharashtra Baseline</span>
        <Badge variant="sage" size="sm">DEMO DATA / SIMULATED</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {GOVT_SCHEMES.map(scheme => (
          <Card key={scheme.id} variant="default" className="p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="earth" size="sm">{scheme.region}</Badge>
                <span className="text-xs font-bold text-forest-700 bg-forest-50 px-2.5 py-1 rounded-full border border-forest-200">
                  {scheme.matchScorePct}% Match
                </span>
              </div>

              <h4 className="text-lg font-serif font-bold text-charcoal-900 leading-snug">{scheme.title}</h4>
              <span className="text-xs text-charcoal-500 font-medium block">{scheme.provider}</span>
              <p className="text-xs text-charcoal-600 leading-relaxed">{scheme.description}</p>

              <div className="p-3 bg-sand-100 rounded-xl space-y-1">
                <span className="text-[10px] uppercase font-bold text-charcoal-400 block">Maximum Incentive</span>
                <span className="text-xl font-bold text-forest-800">
                  Up to ₹{scheme.maxBenefitInr.toLocaleString('en-IN')} Direct Benefit
                </span>
              </div>

              <div className="space-y-1 pt-2">
                <span className="text-[11px] font-bold text-charcoal-700 block">Eligibility Criteria:</span>
                <ul className="space-y-1">
                  {scheme.eligibilityCriteria.map((c, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-xs text-charcoal-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-forest-600 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-sand-200">
              <a href={scheme.officialPortalUrl} target="_blank" rel="noopener noreferrer" className="block w-full">
                <Button variant="primary" size="sm" fullWidth icon={<ExternalLink className="w-4 h-4" />}>
                  Apply on Official Portal
                </Button>
              </a>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
