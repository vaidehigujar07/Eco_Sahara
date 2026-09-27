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
          <svg viewBox="0 0 800 500" className="w-full h-full object-contain">
  <defs>
    <linearGradient id="gardenSky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#F7F1E5" />
      <stop offset="100%" stopColor="#E8EFE8" />
    </linearGradient>

    <linearGradient id="gardenSoil" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor={level >= 5 ? "#527A55" : level >= 3 ? "#78966F" : level >= 2 ? "#A7B79B" : "#D8CDB9"} />
      <stop offset="100%" stopColor={level >= 5 ? "#31563A" : level >= 3 ? "#5F7F61" : level >= 2 ? "#879B83" : "#BBA88E"} />
    </linearGradient>

    <linearGradient id="gardenWater" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#A8D5DD" />
      <stop offset="100%" stopColor="#4D8792" />
    </linearGradient>

    <filter id="gardenShadow">
      <feDropShadow dx="0" dy="5" stdDeviation="6" floodOpacity="0.15" />
    </filter>

    <style>
      {`
        .garden-float {
          animation: gardenFloat 3.5s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .garden-sway {
          animation: gardenSway 4s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: bottom center;
        }

        .garden-water {
          animation: gardenWater 3s ease-in-out infinite;
        }

        .garden-glow {
          animation: gardenGlow 2.5s ease-in-out infinite;
        }

        @keyframes gardenFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }

        @keyframes gardenSway {
          0%, 100% { transform: rotate(-1deg); }
          50% { transform: rotate(1deg); }
        }

        @keyframes gardenWater {
          0%, 100% { opacity: .72; }
          50% { opacity: 1; }
        }

        @keyframes gardenGlow {
          0%, 100% { opacity: .45; }
          50% { opacity: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .garden-float,
          .garden-sway,
          .garden-water,
          .garden-glow {
            animation: none;
          }
        }
      `}
    </style>
  </defs>

  {/* Soft ecosystem atmosphere */}
  <rect x="0" y="0" width="800" height="500" fill="url(#gardenSky)" rx="28" />

  {/* Sun */}
  <circle cx="650" cy="85" r="48" fill="#F2D5A7" opacity=".55" />
  <circle cx="650" cy="85" r="30" fill="#F5D28B" opacity=".75" className="garden-glow" />

  {/* Ground */}
  <polygon
    points="400,110 715,270 400,430 85,270"
    fill="url(#gardenSoil)"
    stroke="#B7CDBB"
    strokeWidth="3"
    filter="url(#gardenShadow)"
  />

  {/* Ground edge */}
  <polygon points="85,270 400,430 400,452 85,292" fill="#805B43" opacity=".65" />
  <polygon points="400,430 715,270 715,292 400,452" fill="#604333" opacity=".75" />

  {/* Small soil details */}
  <g opacity=".35">
    <circle cx="250" cy="290" r="3" fill="#46372D" />
    <circle cx="300" cy="330" r="2" fill="#46372D" />
    <circle cx="510" cy="310" r="3" fill="#46372D" />
    <circle cx="560" cy="270" r="2" fill="#46372D" />
    <circle cx="450" cy="350" r="2" fill="#46372D" />
  </g>

  {/* LEVEL 1: SEED */}
  {level < 2 && (
    <g className="garden-float">
      <ellipse cx="400" cy="275" rx="22" ry="11" fill="#674532" />
      <ellipse cx="397" cy="270" rx="8" ry="5" fill="#D7A46D" />
    </g>
  )}

  {/* LEVEL 2: SPROUT */}
  {level >= 2 && (
    <g className="garden-sway">
      <path d="M400 290 C398 270 400 250 404 230" fill="none" stroke="#477A4D" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="390" cy="242" rx="18" ry="9" fill="#6DA66F" transform="rotate(-25 390 242)" />
      <ellipse cx="414" cy="250" rx="18" ry="9" fill="#4F8D58" transform="rotate(25 414 250)" />
    </g>
  )}

  {/* LEVEL 3: PLANTS */}
  {level >= 3 && (
    <>
      <g className="garden-sway">
        <path d="M245 305 L250 255" stroke="#477A4D" strokeWidth="5" />
        <ellipse cx="240" cy="265" rx="17" ry="8" fill="#5E9C63" transform="rotate(-30 240 265)" />
        <ellipse cx="260" cy="278" rx="17" ry="8" fill="#78AE70" transform="rotate(25 260 278)" />
      </g>

      <g className="garden-sway">
        <path d="M540 320 L545 270" stroke="#477A4D" strokeWidth="5" />
        <ellipse cx="535" cy="278" rx="18" ry="8" fill="#5E9C63" transform="rotate(-25 535 278)" />
        <ellipse cx="555" cy="288" rx="17" ry="8" fill="#78AE70" transform="rotate(28 555 288)" />
      </g>

      <g opacity=".9">
        <circle cx="330" cy="325" r="9" fill="#7BAF70" />
        <circle cx="350" cy="315" r="12" fill="#5F965F" />
        <circle cx="470" cy="325" r="11" fill="#6DA568" />
        <circle cx="490" cy="315" r="9" fill="#86B878" />
      </g>

      <g fill="#D99A78">
        <circle cx="285" cy="300" r="4" />
        <circle cx="515" cy="300" r="4" />
        <circle cx="360" cy="340" r="4" />
      </g>
    </>
  )}

  {/* LEVEL 4: YOUNG TREES */}
  {level >= 4 && (
    <>
      <g className="garden-sway">
        <rect x="205" y="190" width="18" height="105" rx="7" fill="#76503A" />
        <circle cx="214" cy="175" r="45" fill="#356448" />
        <circle cx="182" cy="195" r="27" fill="#4D8158" />
        <circle cx="245" cy="197" r="30" fill="#5D9562" />
        <circle cx="215" cy="145" r="27" fill="#6EA36C" />
      </g>

      <g className="garden-sway">
        <rect x="575" y="195" width="16" height="100" rx="7" fill="#76503A" />
        <circle cx="583" cy="180" r="42" fill="#315D43" />
        <circle cx="555" cy="195" r="27" fill="#4E8758" />
        <circle cx="610" cy="198" r="29" fill="#639B63" />
      </g>

      <g opacity=".9">
        <path d="M150 325 Q175 295 195 325" fill="none" stroke="#477A4D" strokeWidth="9" strokeLinecap="round" />
        <path d="M600 325 Q625 292 650 325" fill="none" stroke="#477A4D" strokeWidth="9" strokeLinecap="round" />
      </g>
    </>
  )}

  {/* LEVEL 5: THRIVING ECOSYSTEM */}
  {level >= 5 && (
    <>
      {/* Pond */}
      <ellipse cx="420" cy="350" rx="105" ry="35" fill="url(#gardenWater)" className="garden-water" stroke="#DDEEF2" strokeWidth="3" />
      <path d="M355 348 Q420 330 485 348" fill="none" stroke="#E8FAFC" strokeWidth="3" opacity=".65" />
      <path d="M380 360 Q420 348 460 360" fill="none" stroke="#E8FAFC" strokeWidth="2" opacity=".5" />

      {/* Bamboo */}
      <g className="garden-sway">
        <rect x="480" y="205" width="7" height="105" rx="3" fill="#5E8F58" />
        <rect x="494" y="190" width="7" height="120" rx="3" fill="#78A86A" />
        <rect x="508" y="212" width="7" height="98" rx="3" fill="#4E8152" />
        <path d="M480 225 H487 M494 220 H501 M508 238 H515" stroke="#3F6D45" strokeWidth="3" />
      </g>

      {/* Shrubs */}
      <g>
        <circle cx="300" cy="330" r="22" fill="#4C8153" />
        <circle cx="325" cy="335" r="18" fill="#659A5D" />
        <circle cx="530" cy="330" r="20" fill="#4C8153" />
        <circle cx="555" cy="335" r="18" fill="#659A5D" />
      </g>
    </>
  )}

  {/* LEVEL 6: FOREST + BIODIVERSITY */}
  {level >= 6 && (
    <>
      {/* Large forest trees */}
      <g className="garden-sway">
        <rect x="105" y="145" width="22" height="150" rx="8" fill="#654735" />
        <circle cx="116" cy="125" r="55" fill="#294F39" />
        <circle cx="75" cy="155" r="36" fill="#3F7350" />
        <circle cx="155" cy="155" r="38" fill="#4E8758" />
        <circle cx="116" cy="92" r="34" fill="#5D9562" />
      </g>

      <g className="garden-sway">
        <rect x="650" y="150" width="21" height="145" rx="8" fill="#654735" />
        <circle cx="660" cy="130" r="52" fill="#294F39" />
        <circle cx="625" cy="160" r="34" fill="#3F7350" />
        <circle cx="700" cy="160" r="37" fill="#4E8758" />
      </g>

      {/* Reeds */}
      <g stroke="#477A4D" strokeWidth="5" strokeLinecap="round">
        <path d="M330 365 L325 335" />
        <path d="M345 365 L350 330" />
        <path d="M500 365 L495 333" />
        <path d="M515 365 L520 335" />
      </g>

      {/* Birds */}
      <g fill="none" stroke="#36584A" strokeWidth="3" strokeLinecap="round">
        <path d="M300 125 Q308 117 316 125 Q324 117 332 125" />
        <path d="M510 115 Q518 107 526 115 Q534 107 542 115" />
      </g>

      {/* Butterflies / biodiversity */}
      <g className="garden-float">
        <circle cx="270" cy="205" r="5" fill="#D99A78" />
        <circle cx="280" cy="205" r="5" fill="#E5B16B" />
        <circle cx="275" cy="212" r="3" fill="#624B3A" />
      </g>

      <g className="garden-float">
        <circle cx="550" cy="170" r="5" fill="#8FB996" />
        <circle cx="560" cy="170" r="5" fill="#D99A78" />
        <circle cx="555" cy="177" r="3" fill="#624B3A" />
      </g>

      {/* Fireflies */}
      <g fill="#F4D77A" className="garden-glow">
        <circle cx="370" cy="180" r="3" />
        <circle cx="440" cy="155" r="3" />
        <circle cx="590" cy="240" r="3" />
        <circle cx="230" cy="235" r="3" />
      </g>
    </>
  )}

  {/* Stage label inside the ecosystem */}
  <g>
    <rect x="300" y="55" width="200" height="38" rx="19" fill="white" opacity=".92" />
    <text x="400" y="80" textAnchor="middle" fontSize="14" fontWeight="700" fill="#31563A">
      {stageTitle.replace(/^Stage [0-9]+:\s*/, '')}
    </text>
  </g>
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
