import React, { useState } from 'react';
import {
  Leaf,
  Home,
  MapPin,
  BookOpen,
  Brain,
  Sprout,
  BarChart3,
  ShieldCheck,
  Sparkles,
  User,
  HelpCircle,
  Info,
  Menu,
  ChevronRight,
  Sun,
  Moon,
  X,
} from 'lucide-react';
import { useEco, PageView } from '../../context/EcoContext';

export interface SidebarProps {
  isDarkTheme?: boolean;
  onToggleTheme?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isDarkTheme = false, onToggleTheme }) => {
  const {
    user,
    currentPage,
    setCurrentPage,
    openEcoGuide,
    openEcoGeniusChat,
    showToast,
  } = useEco();

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const mainNavItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <Home className="w-5 h-5" />,
      action: () => setCurrentPage('dashboard'),
      isCurrent: currentPage === 'dashboard',
    },
    {
      id: 'footprint',
      label: 'Carbon Footprint',
      icon: <Leaf className="w-5 h-5" />,
      action: () => setCurrentPage('footprint'),
      isCurrent: currentPage === 'footprint',
    },
    {
      id: 'ecoroute',
      label: 'Eco Route',
      icon: <MapPin className="w-5 h-5" />,
      action: () => setCurrentPage('ecoroute'),
      isCurrent: currentPage === 'ecoroute',
    },
    {
      id: 'ecoguide',
      label: 'Eco Guide',
      icon: <BookOpen className="w-5 h-5" />,
      action: () => openEcoGuide(),
      isCurrent: false,
    },
    {
      id: 'ecogenius',
      label: 'Eco Genius',
      icon: <Brain className="w-5 h-5" />,
      action: () => openEcoGeniusChat(),
      isCurrent: false,
    },
    {
      id: 'garden',
      label: 'Eco Garden',
      icon: <Sprout className="w-5 h-5" />,
      action: () => setCurrentPage('garden'),
      isCurrent: currentPage === 'garden',
    },
    {
      id: 'consistency',
      label: 'Consistency Heatmap',
      icon: <BarChart3 className="w-5 h-5" />,
      action: () => setCurrentPage('consistency'),
      isCurrent: currentPage === 'consistency',
    },
    {
      id: 'schemes',
      label: 'Government Incentives',
      icon: <ShieldCheck className="w-5 h-5" />,
      action: () => setCurrentPage('schemes'),
      isCurrent: currentPage === 'schemes',
    },
    {
      id: 'recommendations',
      label: 'Recommendations',
      icon: <Sparkles className="w-5 h-5" />,
      action: () => setCurrentPage('actions'),
      isCurrent: currentPage === 'actions' || currentPage === 'whatif',
    },
    {
      id: 'profile',
      label: 'Profile / Settings',
      icon: <User className="w-5 h-5" />,
      action: () => setCurrentPage('privacy'),
      isCurrent: currentPage === 'privacy' || currentPage === 'onboarding',
    },
  ];

  const moreNavItems = [
    {
      id: 'help',
      label: 'Help & Support',
      icon: <HelpCircle className="w-5 h-5" />,
      action: () => {
        showToast('Eco Sahara Support & Knowledge Center', 'info');
      },
    },
    {
      id: 'about',
      label: 'About',
      icon: <Info className="w-5 h-5" />,
      action: () => setCurrentPage('landing'),
    },
  ];

  // Theme Styling Classes matching reference image variants
  const themeClasses = isDarkTheme
    ? {
        sidebarBg: 'bg-[#0f172a] border-r border-slate-800/80 text-slate-100 shadow-xl',
        toggleBtn: 'bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white',
        textPrimary: 'text-slate-100 font-semibold',
        textSecondary: 'text-slate-400',
        navHover: 'hover:bg-slate-800/70 hover:text-white',
        activePill: 'bg-[#1e293b] text-emerald-400 font-bold border border-slate-700/60 shadow-inner',
        activeIcon: 'text-emerald-400',
        inactiveIcon: 'text-slate-400',
        divider: 'border-slate-800/80',
        profileBg: 'hover:bg-slate-800/70',
        tooltipBg: 'bg-slate-900 text-slate-100 border border-slate-700',
      }
    : {
        sidebarBg: 'bg-white border-r border-sand-300/80 text-slate-800 shadow-subtle',
        toggleBtn: 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900',
        textPrimary: 'text-slate-800 font-semibold',
        textSecondary: 'text-slate-400',
        navHover: 'hover:bg-slate-100/80 hover:text-slate-900',
        activePill: 'bg-emerald-50/90 text-emerald-900 font-bold border border-emerald-100/80 shadow-xs',
        activeIcon: 'text-emerald-600',
        inactiveIcon: 'text-slate-500',
        divider: 'border-slate-100',
        profileBg: 'hover:bg-slate-50',
        tooltipBg: 'bg-slate-900 text-white',
      };

  return (
    <aside
      className={`fixed left-0 top-0 bottom-0 z-50 transition-all duration-300 ease-in-out flex flex-col justify-between select-none ${
        themeClasses.sidebarBg
      } ${isCollapsed ? 'w-20' : 'w-64'}`}
    >
      {/* Top Header: Logo & Collapse Button */}
      <div className="p-4 sm:p-5 flex items-center justify-between border-b border-transparent">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-subtle">
            <Leaf className="w-5 h-5 fill-white text-emerald-600" />
          </div>
          {!isCollapsed && (
            <span className={`font-serif text-xl font-bold tracking-tight whitespace-nowrap ${themeClasses.textPrimary}`}>
              Eco Sahara
            </span>
          )}
        </div>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`p-2 rounded-xl transition-colors shrink-0 ${themeClasses.toggleBtn}`}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label="Toggle sidebar"
        >
          <Menu className="w-4 h-4" />
        </button>
      </div>

      {/* Main Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 no-scrollbar">
        {mainNavItems.map(item => {
          const isActive = item.isCurrent;
          return (
            <div key={item.id} className="relative group">
              <button
                onClick={item.action}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm transition-all ${
                  isCollapsed ? 'justify-center' : 'justify-start'
                } ${isActive ? themeClasses.activePill : themeClasses.navHover}`}
              >
                <span className={isActive ? themeClasses.activeIcon : themeClasses.inactiveIcon}>
                  {item.icon}
                </span>

                {!isCollapsed && (
                  <span className={`truncate text-xs font-semibold ${isActive ? 'text-emerald-900 font-bold' : ''}`}>
                    {item.label}
                  </span>
                )}
              </button>

              {/* Hover Tooltip when Collapsed */}
              {isCollapsed && hoveredItem === item.id && (
                <div
                  className={`fixed left-22 px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg z-50 pointer-events-none whitespace-nowrap ${themeClasses.tooltipBg}`}
                >
                  {item.label}
                </div>
              )}
            </div>
          );
        })}

        {/* Divider & MORE Section */}
        <div className={`pt-3 my-2 border-t ${themeClasses.divider}`}>
          {!isCollapsed && (
            <span className={`text-[10px] font-bold uppercase tracking-wider px-3 block mb-2 ${themeClasses.textSecondary}`}>
              MORE
            </span>
          )}

          {moreNavItems.map(item => (
            <div key={item.id} className="relative group">
              <button
                onClick={item.action}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                  isCollapsed ? 'justify-center' : 'justify-start'
                } ${themeClasses.navHover} ${themeClasses.textSecondary}`}
              >
                <span className={themeClasses.inactiveIcon}>{item.icon}</span>

                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </button>

              {/* Hover Tooltip when Collapsed */}
              {isCollapsed && hoveredItem === item.id && (
                <div
                  className={`fixed left-22 px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg z-50 pointer-events-none whitespace-nowrap ${themeClasses.tooltipBg}`}
                >
                  {item.label}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Theme Switcher Toggle (Optional test trigger for Light vs Dark Sidebar) */}
      {onToggleTheme && !isCollapsed && (
        <div className="px-4 py-2 border-t border-transparent flex items-center justify-between">
          <span className={`text-xs ${themeClasses.textSecondary}`}>Theme</span>
          <button
            onClick={onToggleTheme}
            className={`p-1.5 rounded-xl flex items-center gap-1.5 text-xs font-semibold border ${themeClasses.toggleBtn}`}
          >
            {isDarkTheme ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
            <span>{isDarkTheme ? 'Dark Mode' : 'Light Mode'}</span>
          </button>
        </div>
      )}

      {/* Bottom Profile Area */}
      <div className={`p-3 sm:p-4 border-t ${themeClasses.divider}`}>
        <button
          onClick={() => setCurrentPage('privacy')}
          className={`w-full flex items-center justify-between p-2 rounded-2xl transition-all ${themeClasses.profileBg} ${
            isCollapsed ? 'justify-center' : ''
          }`}
          title={`${user.name || 'Khushi Chitlange'} (${user.email || 'khushi@gmail.com'})`}
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center text-sm font-bold shrink-0">
              {user.avatarSymbol || '👤'}
            </div>

            {!isCollapsed && (
              <div className="text-left overflow-hidden">
                <span className={`block text-xs font-bold truncate ${themeClasses.textPrimary}`}>
                  {user.name || 'Khushi Chitlange'}
                </span>
                <span className={`block text-[10px] truncate ${themeClasses.textSecondary}`}>
                  {user.email || 'khushi@gmail.com'}
                </span>
              </div>
            )}
          </div>

          {!isCollapsed && <ChevronRight className={`w-4 h-4 shrink-0 ${themeClasses.textSecondary}`} />}
        </button>
      </div>
    </aside>
  );
};
