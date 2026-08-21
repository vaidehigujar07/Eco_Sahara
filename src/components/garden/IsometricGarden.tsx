import React, { useState } from 'react';
import { GardenState, GardenStage } from '../../types/garden';
import { Sparkles, Droplets, Sun, TreePine, Info, History, ShieldCheck } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';

export interface IsometricGardenProps {
  gardenState: GardenState;
}

export const IsometricGarden: React.FC<IsometricGardenProps> = ({ gardenState }) => {
  const [activeSubTab, setActiveSubTab] = useState<'visual' | 'elements' | 'history'>('visual');

  const {
    level,
    stage,
    stageTitle,
    growthScore,
    nextStageScore,
    growthPct,
    totalSavedKg,
    biodiversityIndex,
    soilHealth,
    waterRetentionPct,
    unlockedElements,
    growthHistory,
    recentGrowthNotification,
  } = gardenState;

  const stageBadgeVariants: Record<GardenStage, 'sand' | 'sage' | 'forest' | 'earth' | 'water'> = {
    SEED: 'sand',
    SPROUT: 'sage',
    PLANTS: 'sage',
    TREES: 'forest',
    THRIVING_ECOSYSTEM: 'forest',
    FOREST: 'earth',
  };

  return (
    <Card
      variant="default"
      role="region"
      aria-label={`Digital Ecosystem Sanctuary: Level ${level} ${stageTitle}, Growth score ${growthScore} points`}
      className="relative overflow-hidden bg-gradient-to-b from-sand-50 via-sand-100 to-sage-50/60 p-6 sm:p-8 space-y-6"
    >
      {/* Accessible Text Summary for Screen Readers */}
      <div className="sr-only">
        Ecosystem Sanctuary status: Level {level} ({stageTitle}). Growth Score: {growthScore} points ({growthPct}% to next stage). Biodiversity index: {biodiversityIndex}%. Soil health: {soilHealth}. Water retention: {waterRetentionPct}%.
      </div>

      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant={stageBadgeVariants[stage] || 'forest'} size="sm">
              Level {level} • {stage.replace('_', ' ')}
            </Badge>
            <span className="text-xs font-semibold text-charcoal-500">{stageTitle}</span>
          </div>
          <h3 className="text-2xl font-serif font-bold text-charcoal-900">Digital Ecosystem Sanctuary</h3>
        </div>

        {/* Growth Score Gauge */}
        <div className="flex items-center gap-4 bg-white/90 backdrop-blur-xs px-4 py-3 rounded-2xl border border-sand-300 shadow-subtle min-w-[240px]">
          <div className="w-full space-y-1">
            <div className="flex justify-between text-xs font-bold text-charcoal-800">
              <span>Growth Score: {growthScore} pts</span>
              <span>{growthPct}% to next stage</span>
            </div>
            <ProgressBar percentage={growthPct} color="forest" height="sm" />
          </div>
        </div>
      </div>

      {/* Cause / Growth Notification Banner */}
      {recentGrowthNotification && (
        <div className="p-3.5 bg-forest-50 border border-forest-200 rounded-2xl text-xs text-forest-900 flex items-center gap-2 animate-slide-up">
          <Sparkles className="w-4 h-4 text-forest-600 shrink-0" />
          <span className="font-semibold">{recentGrowthNotification}</span>
        </div>
      )}

      {/* Internal View Subtabs */}
      <div className="flex items-center gap-2 border-b border-sand-300 pb-2">
        <button
          onClick={() => setActiveSubTab('visual')}
          className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
            activeSubTab === 'visual' ? 'bg-forest-700 text-sand-50' : 'text-charcoal-600 hover:bg-sand-200'
          }`}
        >
          Isometric Canvas
        </button>
        <button
          onClick={() => setActiveSubTab('elements')}
          className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
            activeSubTab === 'elements' ? 'bg-forest-700 text-sand-50' : 'text-charcoal-600 hover:bg-sand-200'
          }`}
        >
          Unlocked Elements ({unlockedElements.filter(e => e.isUnlocked).length})
        </button>
        <button
          onClick={() => setActiveSubTab('history')}
          className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
            activeSubTab === 'history' ? 'bg-forest-700 text-sand-50' : 'text-charcoal-600 hover:bg-sand-200'
          }`}
        >
          Growth History
        </button>
      </div>

      {/* SUBTAB 1: ISOMETRIC CANVAS VISUALIZER */}
      {activeSubTab === 'visual' && (
        <div className="relative w-full h-80 sm:h-96 my-2 flex items-center justify-center rounded-3xl bg-sand-200/40 border border-sand-300/60 overflow-hidden shadow-inner">
          <svg viewBox="0 0 800 500" className="w-full h-full object-contain" aria-hidden="true">
            <defs>
              <linearGradient id="desertSoil" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EAE4D7" />
                <stop offset="100%" stopColor="#D8CDB9" />
              </linearGradient>

              <linearGradient id="nourishedSoil" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A0B9AC" />
                <stop offset="50%" stopColor="#7A9A8B" />
                <stop offset="100%" stopColor="#4E8865" />
              </linearGradient>

              <linearGradient id="oasisWater" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9AC2CB" />
                <stop offset="100%" stopColor="#4A7C89" />
              </linearGradient>
            </defs>

            {/* Atmosphere Sun */}
            <circle cx="400" cy="80" r="180" fill="#FAF7F0" opacity="0.8" />
            <circle cx="400" cy="80" r="80" fill="#F2D5C2" opacity="0.3" />

            {/* Isometric Ground Diamond Plate */}
            <polygon
              points="400,120 700,270 400,420 100,270"
              fill={level >= 2 ? 'url(#nourishedSoil)' : 'url(#desertSoil)'}
              stroke="#C4D7CC"
              strokeWidth="2"
            />

            {/* Extruded Soil Edge */}
            <polygon points="100,270 400,420 400,445 100,295" fill="#8C5E47" opacity="0.8" />
            <polygon points="400,420 700,270 700,295 400,445" fill="#6B4431" opacity="0.9" />

            {/* Stage 1 SEED */}
            {stage === 'SEED' && (
              <circle cx="400" cy="270" r="6" fill="#6B4431" stroke="#D9A27F" strokeWidth="2" />
            )}

            {/* Stage 2 SPROUT */}
            {level >= 2 && (
              <ellipse cx="400" cy="300" rx="90" ry="45" fill="url(#oasisWater)" opacity="0.85" stroke="#DDEEF2" strokeWidth="3" />
            )}

            {/* Stage 3 PLANTS */}
            <g transform="translate(360, 160)">
              <path d="M 38 110 L 42 70 L 46 110 Z" fill="#6B4431" />
              <circle cx="42" cy="60" r="28" fill="#325E47" opacity="0.9" />
              <circle cx="28" cy="70" r="22" fill="#4E8865" opacity="0.8" />
              <circle cx="58" cy="68" r="20" fill="#254836" opacity="0.85" />
            </g>

            {/* Stage 4 TREES & SHRUBS */}
            {level >= 3 && (
              <>
                <g transform="translate(240, 220)">
                  <circle cx="20" cy="40" r="14" fill="#8FB996" />
                  <circle cx="34" cy="44" r="10" fill="#325E47" />
                  <circle cx="26" cy="32" r="5" fill="#D9A27F" />
                </g>
                <g transform="translate(520, 230)">
                  <circle cx="20" cy="40" r="16" fill="#4E8865" />
                  <circle cx="15" cy="35" r="4" fill="#F2D5C2" />
                  <circle cx="26" cy="38" r="4" fill="#D9A27F" />
                </g>
              </>
            )}

            {/* Stage 5 THRIVING ECOSYSTEM & BAMBOO */}
            {level >= 4 && (
              <g transform="translate(470, 140)">
                <rect x="20" y="30" width="4" height="70" fill="#8FB996" rx="2" />
                <rect x="30" y="20" width="5" height="80" fill="#4E8865" rx="2" />
                <rect x="42" y="35" width="4" height="65" fill="#8FB996" rx="2" />
              </g>
            )}

            {/* Stage 6 FOREST & BUTTERFLIES */}
            {level >= 5 && (
              <>
                <circle cx="380" cy="200" r="4" fill="#D9A27F" className="animate-ping" />
                <circle cx="440" cy="220" r="4" fill="#4E8865" className="animate-ping" />
              </>
            )}
          </svg>

          {/* Ambient Overlay */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-sand-300/80 text-xs">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 font-semibold text-charcoal-800">
                <Sun className="w-4 h-4 text-amber-600" />
                Soil: <strong className="text-forest-800">{soilHealth}</strong>
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-charcoal-800">
                <Droplets className="w-4 h-4 text-water-500" />
                Moisture: <strong className="text-water-800">{waterRetentionPct}%</strong>
              </span>
            </div>
            <span className="text-[11px] text-charcoal-500 italic">
              Driven by verified daily carbon reductions
            </span>
          </div>
        </div>
      )}

      {/* SUBTAB 2: UNLOCKED CATEGORY ELEMENTS */}
      {activeSubTab === 'elements' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {unlockedElements.map(elem => (
            <div
              key={elem.id}
              className={`p-4 rounded-2xl border transition-all ${
                elem.isUnlocked ? 'bg-white border-sand-300 shadow-subtle' : 'bg-sand-100/50 border-dashed border-sand-300 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-charcoal-900 uppercase">{elem.name}</span>
                <Badge variant={elem.isUnlocked ? 'forest' : 'sand'} size="sm">
                  {elem.isUnlocked ? `${elem.count} Unlocked` : `Unlocks at ${elem.unlockedAtScore} pts`}
                </Badge>
              </div>
              <span className="text-sm font-serif font-bold text-forest-800 block mt-1">{elem.mappedElement}</span>
              <p className="text-xs text-charcoal-600 mt-1 leading-relaxed">{elem.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* SUBTAB 3: GROWTH HISTORY LOG */}
      {activeSubTab === 'history' && (
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
            Ecosystem Cause & Growth History
          </h4>
          <div className="space-y-2">
            {growthHistory.map(log => (
              <div key={log.id} className="p-4 bg-white rounded-2xl border border-sand-300 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-charcoal-500">{log.timestamp}</span>
                  <span className="font-bold text-forest-700">+{log.scoreGained} Growth Score</span>
                </div>
                <h5 className="text-sm font-serif font-bold text-charcoal-900">{log.cause}</h5>
                <p className="text-xs text-charcoal-600 italic">"{log.explanation}"</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};
