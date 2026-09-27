import React, { useState } from 'react';
import { useEco } from '../context/EcoContext';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ImpactCertificate } from '../components/impact/ImpactCertificate';
import { LeaderboardCard } from '../components/impact/LeaderboardCard';
import { BadgesGrid } from '../components/impact/BadgesGrid';
import { CarbonReceiptCard } from '../components/ui/CarbonReceiptCard';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { calculateImpactRank, RankScope, RankPeriod } from '../services/rankEngine';
import { VERIFIED_PROJECTS_CATALOG } from '../services/projectsService';
import { Tabs } from '../components/ui/Tabs';
import { MapPin, Award, ShieldCheck, Share2, CheckCircle2, Info, ExternalLink } from 'lucide-react';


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

export const MyImpactPage: React.FC = () => {
  const { user, summary, consistencyStats, impactLedger, showToast } = useEco();

  const [activeTab, setActiveTab] = useState<'certificate' | 'statement' | 'leaderboard' | 'projects'>('certificate');

  const mainTabs = [
    { id: 'certificate', label: 'Official Certificate' },
    { id: 'statement', label: 'Carbon Receipt Statement' },
    { id: 'leaderboard', label: 'Leaderboard & Badges' },
    { id: 'projects', label: 'Where Impact Goes' },
  ];

  const handleShareStatement = () => {
    showToast('Environmental Impact Certificate link copied to clipboard!', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6">
      <SectionHeader
        eyebrow="Verified Environmental Record"
        title="My Impact & Carbon Certification"
        subtitle="Your official carbon retirement certificate, community leaderboards, achievement badges, and third-party verified projects."
        action={
          <Button variant="outline" size="sm" onClick={handleShareStatement} icon={<Share2 className="w-4 h-4 text-forest-700" />}>
            Share Certificate
          </Button>
        }
      />

      {/* Main Feature Tabs */}
      <Tabs tabs={mainTabs} activeTab={activeTab} onChange={t => setActiveTab(t as any)} />

      {/* TAB 1: OFFICIAL RETIREMENT CERTIFICATE */}
      {activeTab === 'certificate' && (
        <div className="space-y-6">
          <ImpactCertificate user={user} summary={summary} />
        </div>
      )}

      {/* TAB 2: CARBON RECEIPT STATEMENT */}
      {activeTab === 'statement' && (
        <div className="space-y-6">
          <CarbonReceiptCard summary={summary} dataState={summary.dataState} userName={user.name} cityName={user.city} />
        </div>
      )}

      {/* TAB 3: LEADERBOARD & BADGES */}
      {activeTab === 'leaderboard' && (
        <div className="space-y-8">
          <LeaderboardCard user={user} summary={summary} />
          <BadgesGrid user={user} summary={summary} />
        </div>
      )}

      {/* TAB 4: WHERE YOUR IMPACT GOES */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-2xl font-serif font-bold text-charcoal-900">Where Your Impact Goes</h3>
              <p className="text-xs text-charcoal-500">
                Verified local environmental initiatives in Maharashtra backed by third-party satellite audits.
              </p>
            </div>
            <Badge variant="sage" size="sm">DEMO DATA / SIMULATED</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_PROJECTS_CATALOG.map(proj => (
              <Card key={proj.id} variant="default" className="p-0 overflow-hidden flex flex-col justify-between">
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
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h4 className="text-lg font-serif font-bold text-charcoal-900">{proj.title}</h4>
                    <span className="text-xs text-charcoal-500 font-medium block">{proj.location}</span>
                    <p className="text-xs text-charcoal-600 leading-relaxed">{proj.description}</p>
                  </div>

                  <div className="pt-3 border-t border-sand-200 space-y-2 text-xs">
                    <div className="flex justify-between font-bold text-charcoal-800">
                      <span>Verified Carbon Reduction:</span>
                      <span>{proj.currentCo2ReductionTons} / {proj.targetCo2ReductionTons} Tons</span>
                    </div>
                    <span className="text-[10px] text-charcoal-500 italic block">
                      Source: {proj.partnerOrg} • Verified {proj.lastVerifiedDate}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
