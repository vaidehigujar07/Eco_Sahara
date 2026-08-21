import React from 'react';
import { UserProfile } from '../../types/user';
import { UserFootprintSummary } from '../../types/carbon';
import { getAchievementBadges } from '../../services/leaderboardService';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Lock, CheckCircle2 } from 'lucide-react';

export interface BadgesGridProps {
  user: UserProfile;
  summary: UserFootprintSummary;
}

export const BadgesGrid: React.FC<BadgesGridProps> = ({ user, summary }) => {
  const badges = getAchievementBadges(user, summary);

  return (
    <Card variant="default" className="p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between border-b border-sand-200 pb-4">
        <div>
          <Badge variant="sage" size="sm">Environmental Achievements</Badge>
          <h3 className="text-2xl font-serif font-bold text-charcoal-900 mt-1">Unlocked Badges & Honors</h3>
        </div>
        <span className="text-xs font-bold text-forest-800 bg-forest-50 px-3 py-1 rounded-full border border-forest-200">
          {badges.filter(b => b.isUnlocked).length} / {badges.length} Unlocked
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {badges.map(badge => (
          <div
            key={badge.id}
            className={`p-4 rounded-2xl border transition-all flex items-start gap-3 ${
              badge.isUnlocked
                ? 'bg-white border-sand-300 shadow-subtle'
                : 'bg-sand-100/40 border-dashed border-sand-300 opacity-60'
            }`}
          >
            <div className={`p-3 rounded-2xl text-2xl shrink-0 ${badge.isUnlocked ? 'bg-sand-100' : 'bg-sand-200'}`}>
              {badge.iconSymbol}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <h4 className="text-sm font-serif font-bold text-charcoal-900">{badge.title}</h4>
                {badge.isUnlocked ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-forest-600 shrink-0" />
                ) : (
                  <Lock className="w-3.5 h-3.5 text-charcoal-400 shrink-0" />
                )}
              </div>
              <p className="text-xs text-charcoal-600 leading-relaxed font-sans">{badge.description}</p>
              {badge.isUnlocked && badge.unlockedAtDate && (
                <span className="text-[10px] text-forest-700 font-semibold block pt-1">
                  Unlocked on {badge.unlockedAtDate}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
