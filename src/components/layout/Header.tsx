import React from 'react';
import { Leaf, Users, RefreshCw, BarChart2, Compass, ShieldCheck, TreePine, MapPin, Flame, Sliders, Sparkles, Lock, Bot } from 'lucide-react';
import { useEco, PageView } from '../../context/EcoContext';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export const Header: React.FC = () => {
  const { user, currentPage, setCurrentPage, toggleFamilyMode, resetDemoData, openEcoGuide, openEcoGeniusChat } = useEco();

  const navItems: { id: PageView; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart2 className="w-4 h-4" /> },
    { id: 'footprint', label: 'Footprint', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'ecoroute', label: 'EcoRoute', icon: <Compass className="w-4 h-4" /> },
    { id: 'whatif', label: 'What-If', icon: <Sliders className="w-4 h-4" /> },
    { id: 'actions', label: 'Actions', icon: <Leaf className="w-4 h-4" /> },
    { id: 'consistency', label: 'Rhythm', icon: <Flame className="w-4 h-4" /> },
    { id: 'garden', label: 'My Garden', icon: <TreePine className="w-4 h-4" /> },
    { id: 'impact', label: 'My Impact', icon: <MapPin className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-sand-100/90 backdrop-blur-md border-b border-sand-300/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <div className="flex items-center gap-5">
            <button
              onClick={() => setCurrentPage('landing')}
              className="flex items-center gap-3 group text-left focus:outline-none"
            >
              <div className="w-10 h-10 rounded-2xl bg-forest-700 text-sand-50 flex items-center justify-center shadow-subtle group-hover:bg-forest-800 transition-colors">
                <Leaf className="w-5 h-5 text-sage-200" />
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-forest-900 block leading-none">
                  ECO SAHARA
                </span>
                <span className="text-[10px] font-sans text-charcoal-500 tracking-wider uppercase hidden sm:block">
                  Climate Intelligence
                </span>
              </div>
            </button>

            {/* Desktop Nav Items */}
            <nav className="hidden xl:flex items-center gap-1">
              {navItems.map(item => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-2 text-xs font-semibold rounded-xl transition-all ${
                      isActive
                        ? 'bg-forest-700 text-sand-50 shadow-subtle'
                        : 'text-charcoal-700 hover:text-forest-900 hover:bg-sand-200/80'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* User Controls & Chatbots */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* EcoGenius AI Trigger Button */}
            <Button
              variant="primary"
              size="sm"
              onClick={openEcoGeniusChat}
              icon={<Bot className="w-4 h-4 text-sage-200" />}
            >
              EcoGenius AI
            </Button>

            {/* Privacy Center Shortcut */}
            <button
              onClick={() => setCurrentPage('privacy')}
              title="Privacy & Transparency Center"
              className="p-2 text-charcoal-500 hover:text-forest-800 rounded-xl hover:bg-sand-200 transition-colors"
              aria-label="Privacy Center"
            >
              <Lock className="w-4 h-4" />
            </button>

            {/* Family Mode Toggle */}
            <Button
              variant={user.isFamilyMode ? 'secondary' : 'outline'}
              size="sm"
              onClick={toggleFamilyMode}
              icon={<Users className="w-4 h-4 text-forest-700" />}
              className="hidden sm:inline-flex"
            >
              {user.isFamilyMode ? 'Family (4)' : 'Individual'}
            </Button>

            {/* User Profile Avatar Chip */}
            <div className="flex items-center gap-2 pl-2 border-l border-sand-300">
              <div className="text-right hidden sm:block">
                <span className="block text-xs font-bold text-charcoal-900">{user.name}</span>
                <span className="block text-[10px] text-charcoal-500">{user.city} • Top {user.impactRankPercentile}%</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-forest-100 border border-forest-300 text-forest-800 flex items-center justify-center text-base font-bold shadow-subtle">
                {user.avatarSymbol || '🌿'}
              </div>
            </div>

            {/* Reset Demo Button */}
            <button
              onClick={resetDemoData}
              title="Reset Demo Data"
              className="p-2 text-charcoal-400 hover:text-earth-500 rounded-xl hover:bg-sand-200 transition-colors"
              aria-label="Reset demo data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
