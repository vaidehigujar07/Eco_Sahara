import React, { useState } from 'react';
import { useEco } from '../context/EcoContext';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ActionCard } from '../components/actions/ActionCard';
import { VerificationModal } from '../components/actions/VerificationModal';
import { Tabs } from '../components/ui/Tabs';
import { ACTION_CATALOG } from '../data/actionCatalog';
import { Action } from '../types/actions';
import { CarbonCategory } from '../types/carbon';

export const ActionsPage: React.FC = () => {
  const { verifiedActions, verifyAction } = useEco();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedActionForVerification, setSelectedActionForVerification] = useState<Action | null>(null);

  const categories = [
    { id: 'all', label: 'All Actions', count: ACTION_CATALOG.length },
    { id: 'transportation', label: 'Transportation' },
    { id: 'energy', label: 'Energy' },
    { id: 'food', label: 'Food & Diet' },
    { id: 'shopping', label: 'Shopping' },
    { id: 'waste', label: 'Waste' },
  ];

  const filteredActions = selectedCategory === 'all'
    ? ACTION_CATALOG
    : ACTION_CATALOG.filter(a => a.category === selectedCategory);

  const verifiedTodayIds = verifiedActions.map(a => a.actionId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-6">
      <SectionHeader
        eyebrow="Verified Micro-Actions"
        title="Take Realistic Steps & Verify Impact"
        subtitle="Every action requires zero-speculation verification (photo, ticket receipt, or smart meter audit) to log verified CO₂e savings."
      />

      <Tabs tabs={categories} activeTab={selectedCategory} onChange={setSelectedCategory} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredActions.map(action => (
          <ActionCard
            key={action.id}
            action={action}
            onVerify={setSelectedActionForVerification}
            isVerifiedToday={verifiedTodayIds.includes(action.id)}
          />
        ))}
      </div>

      <VerificationModal
        action={selectedActionForVerification}
        isOpen={selectedActionForVerification !== null}
        onClose={() => setSelectedActionForVerification(null)}
        onConfirmVerification={(action, note, img) => verifyAction(action, note, img)}
      />
    </div>
  );
};
