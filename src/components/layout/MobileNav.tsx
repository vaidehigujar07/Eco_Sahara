import React from 'react';
import { BarChart2, Compass, Leaf, TreePine, MapPin, Flame, Sliders } from 'lucide-react';
import { useEco, PageView } from '../../context/EcoContext';

export const MobileNav: React.FC = () => {
  const { currentPage, setCurrentPage } = useEco();

  const navItems: { id: PageView; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart2 className="w-5 h-5" /> },
    { id: 'footprint', label: 'Footprint', icon: <Leaf className="w-5 h-5" /> },
    { id: 'ecoroute', label: 'EcoRoute', icon: <Compass className="w-5 h-5" /> },
    { id: 'whatif', label: 'WhatIf', icon: <Sliders className="w-5 h-5" /> },
    { id: 'actions', label: 'Act', icon: <Leaf className="w-5 h-5" /> },
    { id: 'consistency', label: 'Rhythm', icon: <Flame className="w-5 h-5" /> },
    { id: 'garden', label: 'Garden', icon: <TreePine className="w-5 h-5" /> },
    { id: 'impact', label: 'Impact', icon: <MapPin className="w-5 h-5" /> },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-sand-300 shadow-floating px-1 py-1">
      <nav className="flex items-center justify-around">
        {navItems.map(item => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all ${
                isActive ? 'text-forest-700 font-bold' : 'text-charcoal-500 hover:text-charcoal-800'
              }`}
            >
              <div className={`p-1 rounded-lg ${isActive ? 'bg-forest-100' : ''}`}>
                {item.icon}
              </div>
              <span className="text-[9px] mt-0.5 font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
