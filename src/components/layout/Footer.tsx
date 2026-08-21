import React from 'react';
import { Leaf, ShieldCheck, Heart, Lock } from 'lucide-react';
import { useEco } from '../../context/EcoContext';

export const Footer: React.FC = () => {
  const { setCurrentPage } = useEco();

  return (
    <footer className="bg-charcoal-900 text-sand-200 border-t border-charcoal-800 pt-12 pb-24 lg:pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-forest-600 text-sand-50 flex items-center justify-center">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">ECO SAHARA</span>
            </div>
            <p className="text-sand-400 text-sm max-w-md leading-relaxed font-sans">
              "Your choices leave a footprint. Make yours lighter."
              Eco Sahara is an intelligent climate-tech platform helping households measure, verify, and transform carbon footprint into lush digital ecosystems.
            </p>
            <div className="flex items-center gap-2 text-xs text-sage-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Deterministic Science • IPCC, DEFRA & CEA Grid Certified Factors</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sand-400">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setCurrentPage('dashboard')} className="hover:text-white transition-colors">
                  Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('onboarding')} className="hover:text-white transition-colors">
                  Carbon Onboarding
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('ecoroute')} className="hover:text-white transition-colors">
                  EcoRoute Mobility
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('actions')} className="hover:text-white transition-colors">
                  Verified Micro-Actions
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('garden')} className="hover:text-white transition-colors">
                  My Garden Ecosystem
                </button>
              </li>
            </ul>
          </div>

          {/* Methodology & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sand-400">Trust & Privacy</h4>
            <ul className="space-y-2 text-sm text-sand-400">
              <li>
                <button onClick={() => setCurrentPage('impact')} className="hover:text-white transition-colors">
                  My Impact Statement
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('privacy')} className="hover:text-white transition-colors flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-sage-300" /> Privacy & Calculation Center
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('schemes')} className="hover:text-white transition-colors">
                  Govt Green Incentives
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('family')} className="hover:text-white transition-colors">
                  Family Mode Allocation
                </button>
              </li>
              <li className="pt-2 text-xs text-sand-500">
                Region: Pune & Maharashtra Baseline
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-charcoal-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-sand-400 gap-4">
          <p>© 2026 Eco Sahara Inc. All rights reserved. Zero fake points. Real verified impact.</p>
          <div className="flex items-center gap-1 text-sand-400">
            <span>Crafted for human ecosystem flourishing</span>
            <Heart className="w-3.5 h-3.5 text-earth-400 inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};
