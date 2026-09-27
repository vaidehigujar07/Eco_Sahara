import React from 'react';
import { useEco } from '../context/EcoContext';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { CarbonValue } from '../components/ui/CarbonValue';
import { Button } from '../components/ui/Button';
import { SUPPORTED_PROJECTS } from '../data/projectsCatalog';
import { MapPin, Award, ShieldCheck, Share2, FileText, CheckCircle2 } from 'lucide-react';


const getImpactFallbackImage = (category: string) => {
  const backgrounds: Record<string, { sky: string; ground: string; accent: string; title: string }> = {
    forestation: {
      sky: '#DDEFE0',
      ground: '#6E9B68',
      accent: '#315E47',
      title: 'Native Forest Restoration',
    },
    water_restoration: {
      sky: '#D9EEF2',
      ground: '#6EA5AD',
      accent: '#315F68',
      title: 'Water Restoration',
    },
    renewable_energy: {
      sky: '#F7EBCB',
      ground: '#A8B77A',
      accent: '#D28B3F',
      title: 'Clean Renewable Energy',
    },
  };

  const theme = backgrounds[category] || backgrounds.forestation;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
      <rect width="800" height="450" fill="${theme.sky}"/>
      <circle cx="650" cy="100" r="55" fill="#F4D47B" opacity=".85"/>
      <path d="M0 300 Q180 220 360 300 T800 280 V450 H0Z" fill="${theme.ground}"/>
      <path d="M0 350 Q200 270 400 350 T800 330 V450 H0Z" fill="${theme.accent}" opacity=".72"/>
      <circle cx="170" cy="250" r="55" fill="${theme.accent}" opacity=".9"/>
      <circle cx="125" cy="275" r="38" fill="${theme.accent}" opacity=".85"/>
      <circle cx="220" cy="275" r="42" fill="${theme.accent}" opacity=".8"/>
      <path d="M360 360 Q420 300 480 360 T600 360" fill="none" stroke="white" stroke-width="14" opacity=".5"/>
      <text x="400" y="410" text-anchor="middle" font-family="Arial, sans-serif" font-size="25" font-weight="700" fill="#263D32">${theme.title}</text>
    </svg>
  `;

  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
};

export const ImpactPage: React.FC = () => {
  const { user, summary, impactLedger, showToast } = useEco();

  const handleShareStory = () => {
    showToast('Carbon Story link copied to clipboard! Ready to share.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6">
      <SectionHeader
        eyebrow="Transparent Ledger"
        title="Impact Hub & Verified Ledger"
        subtitle="Track your Pune community rank, view third-party verified climate project allocations, and inspect your immutable impact log."
        action={
          <Button variant="outline" size="sm" onClick={handleShareStory} icon={<Share2 className="w-4 h-4 text-forest-700" />}>
            Share Carbon Story
          </Button>
        }
      />

      {/* IMPACT RANK BANNER */}
      <Card variant="default" className="p-8 bg-gradient-to-r from-forest-900 via-forest-800 to-charcoal-900 text-sand-50 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Badge variant="sage" size="sm">Pune City Community</Badge>
            <h2 className="text-3xl font-serif font-bold text-white mt-1">
              Impact Rank: Top {user.impactRankPercentile}% in Pune
            </h2>
            <p className="text-sand-300 text-sm mt-1">
              Based on monthly verified CO₂e savings compared to Pune district household average (420 kg/mo).
            </p>
          </div>

          <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 text-center shrink-0">
            <span className="text-[10px] font-bold uppercase text-sage-300 block">Community Tier</span>
            <span className="text-xl font-serif font-bold text-white">Eco Catalyst</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-forest-700">
          <div>
            <span className="text-xs text-sand-300 block">Your Cumulative Saved</span>
            <span className="text-2xl font-bold text-white">{summary.totalSavedCumulativeKg} kg CO₂e</span>
          </div>
          <div>
            <span className="text-xs text-sand-300 block">Active Pune Stewards</span>
            <span className="text-2xl font-bold text-white">12,480 Households</span>
          </div>
          <div>
            <span className="text-xs text-sand-300 block">Verified Verification Rate</span>
            <span className="text-2xl font-bold text-emerald-400">100% Audit Rate</span>
          </div>
        </div>
      </Card>

      {/* WHERE YOUR IMPACT GOES - SUPPORTED PROJECTS */}
      <div className="space-y-6">
        <h3 className="text-xl font-serif font-bold text-charcoal-900">Supported Climate Projects in Maharashtra</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUPPORTED_PROJECTS.map(proj => (
            <Card key={proj.id} variant="default" className="p-0 overflow-hidden">
              <div className="h-44 relative">
                <img
                    src={proj.imageUrl}
                    alt={proj.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    onError={(event) => {
                      const image = event.currentTarget;
                      if (image.dataset.fallbackApplied === 'true') return;
                      image.dataset.fallbackApplied = 'true';
                      image.src = getImpactFallbackImage(proj.category);
                    }}
                  />
                <div className="absolute top-3 left-3">
                  <Badge variant="forest" size="sm">{proj.category.replace('_', ' ')}</Badge>
                </div>
              </div>
              <div className="p-5 space-y-3">
                <h4 className="text-base font-serif font-bold text-charcoal-900">{proj.title}</h4>
                <span className="text-xs text-charcoal-500 font-medium block">{proj.location}</span>
                <p className="text-xs text-charcoal-600 line-clamp-2">{proj.description}</p>
                <div className="pt-3 border-t border-sand-200 text-[11px] text-charcoal-500 italic">
                  Partner: {proj.partnerOrg}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* IMMUTABLE IMPACT LEDGER TABLE */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-serif font-bold text-charcoal-900">Verified Impact Ledger</h3>
          <span className="text-xs text-charcoal-500 font-semibold">{impactLedger.length} Verified Entries</span>
        </div>

        <Card variant="default" className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-sand-100 border-b border-sand-300 text-xs font-bold text-charcoal-600 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Timestamp</th>
                  <th className="py-3.5 px-4">Action</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4 text-right">CO₂e Saved</th>
                  <th className="py-3.5 px-4">Verification Audit</th>
                  <th className="py-3.5 px-4">Project Attributed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-200 text-xs">
                {impactLedger.map(item => (
                  <tr key={item.id} className="hover:bg-sand-50 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-charcoal-500">{item.timestamp}</td>
                    <td className="py-3.5 px-4 font-bold text-charcoal-900">{item.actionTitle}</td>
                    <td className="py-3.5 px-4">
                      <Badge variant="sage" size="sm">{item.category}</Badge>
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-forest-800">
                      +{item.co2SavedKg} kg
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="flex items-center gap-1 text-emerald-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {item.verificationMethod}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-charcoal-600 font-medium">{item.projectAttributed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};
