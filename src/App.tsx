import React from 'react';
import { EcoProvider, useEco } from './context/EcoContext';
import { Header } from './components/layout/Header';
import { MobileNav } from './components/layout/MobileNav';
import { Footer } from './components/layout/Footer';
import { Toast } from './components/ui/Toast';
import { EcoGuideDrawer } from './components/ecoguide/EcoGuideDrawer';
import { EcoGeniusChatbot } from './components/chat/EcoGeniusChatbot';

import { LandingPage } from './pages/LandingPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { FootprintPage } from './pages/FootprintPage';
import { EcoRoutePage } from './pages/EcoRoutePage';
import { ActionsPage } from './pages/ActionsPage';
import { GardenPage } from './pages/GardenPage';
import { ConsistencyPage } from './pages/ConsistencyPage';
import { WhatIfPage } from './pages/WhatIfPage';
import { MyImpactPage } from './pages/MyImpactPage';
import { FamilyPage } from './pages/FamilyPage';
import { GovtSchemesPage } from './pages/GovtSchemesPage';
import { PrivacyCenterPage } from './pages/PrivacyCenterPage';

const MainContent: React.FC = () => {
  const {
    currentPage,
    isEcoGuideOpen,
    closeEcoGuide,
    isEcoGeniusChatOpen,
    closeEcoGeniusChat,
    toast,
    clearToast,
  } = useEco();

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage />;
      case 'onboarding':
        return <OnboardingPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'footprint':
        return <FootprintPage />;
      case 'ecoroute':
        return <EcoRoutePage />;
      case 'whatif':
        return <WhatIfPage />;
      case 'actions':
        return <ActionsPage />;
      case 'consistency':
        return <ConsistencyPage />;
      case 'garden':
        return <GardenPage />;
      case 'impact':
        return <MyImpactPage />;
      case 'family':
        return <FamilyPage />;
      case 'schemes':
        return <GovtSchemesPage />;
      case 'privacy':
        return <PrivacyCenterPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-sand-100 text-charcoal-800 font-sans selection:bg-forest-100 selection:text-forest-800">
      <Header />
      <main className="flex-1 pb-16 lg:pb-0">{renderPage()}</main>
      <Footer />
      <MobileNav />
      <EcoGuideDrawer isOpen={isEcoGuideOpen} onClose={closeEcoGuide} />
      <EcoGeniusChatbot isOpen={isEcoGeniusChatOpen} onClose={closeEcoGeniusChat} />
      {toast && <Toast message={toast.message} type={toast.type} onClose={clearToast} />}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <EcoProvider>
      <MainContent />
    </EcoProvider>
  );
};

export default App;
