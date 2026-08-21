import React, { useState } from 'react';
import { UserProfile } from '../../types/user';
import { UserFootprintSummary } from '../../types/carbon';
import { getLeaderboardEntries, LeaderboardEntry } from '../../services/leaderboardService';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Tabs } from '../ui/Tabs';
import { Award, Flame, ShieldCheck, Trophy } from 'lucide-react';

export interface LeaderboardCardProps {
  user: UserProfile;
  summary: UserFootprintSummary;
}

export const LeaderboardCard: React.FC<LeaderboardCardProps> = ({ user, summary }) => {
  const [period, setPeriod] = useState<'this_week' | 'all_time'>('this_week');

  const { thisWeekRank, allTimeRank, entries } = getLeaderboardEntries(user, summary, period);
  const currentRank = period === 'this_week' ? thisWeekRank : allTimeRank;

  const periodTabs = [
    { id: 'this_week', label: 'This Week Rank' },
    { id: 'all_time', label: 'All-Time Rank' },
  ];

  return (
    <Card variant="default" className="p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sand-200 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="forest" size="sm">Community Leaderboard</Badge>
            <span className="text-xs font-semibold text-charcoal-500">Pune Stewards • Verified CO₂e Reduction</span>
          </div>
          <h3 className="text-2xl font-serif font-bold text-charcoal-900">Pune Community Leaderboard</h3>
        </div>

        <Tabs tabs={periodTabs} activeTab={period} onChange={p => setPeriod(p as any)} />
      </div>

      {/* User Current Rank Highlight Banner */}
      <div className="p-4 bg-gradient-to-r from-forest-800 to-forest-900 text-sand-50 rounded-2xl flex items-center justify-between shadow-subtle">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-forest-700 border border-forest-600 flex items-center justify-center text-xl">
            {user.avatarSymbol || '🌿'}
          </div>
          <div>
            <span className="text-xs text-sage-200 block font-semibold">Your Current Rank ({period === 'this_week' ? 'This Week' : 'All-Time'})</span>
            <span className="text-xl font-serif font-bold text-white">
              #{currentRank} in Pune Community
            </span>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs text-sage-200 block font-semibold">Streak</span>
          <span className="text-lg font-bold text-amber-300 flex items-center gap-1 justify-end">
            <Flame className="w-4 h-4 text-amber-400" /> {user.consistencyStreakDays} Days
          </span>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse font-sans text-xs">
          <thead>
            <tr className="bg-sand-100 border-b border-sand-300 font-bold text-charcoal-600 uppercase tracking-wider">
              <th className="py-3 px-3">Rank</th>
              <th className="py-3 px-3">Steward</th>
              <th className="py-3 px-3 text-right">CO₂e Reduced</th>
              <th className="py-3 px-3 text-right">Streak</th>
              <th className="py-3 px-3 text-right">Baseline %</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sand-200">
            {entries.map(entry => (
              <tr
                key={entry.rank}
                className={`transition-colors ${
                  entry.isCurrentUser
                    ? 'bg-forest-50 font-bold border-l-4 border-l-forest-700'
                    : 'hover:bg-sand-50'
                }`}
              >
                <td className="py-3.5 px-3 font-mono font-bold">
                  {entry.rank === 1 ? '🥇 #1' : entry.rank === 2 ? '🥈 #2' : entry.rank === 3 ? '🥉 #3' : `#${entry.rank}`}
                </td>
                <td className="py-3.5 px-3">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{entry.avatarSymbol}</span>
                    <span className={entry.isCurrentUser ? 'text-forest-900 font-extrabold' : 'text-charcoal-900 font-semibold'}>
                      {entry.userName}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-3 text-right font-bold text-forest-800">
                  {entry.verifiedReductionKg} kg
                </td>
                <td className="py-3.5 px-3 text-right font-bold text-amber-700">
                  {entry.streakDays}d
                </td>
                <td className="py-3.5 px-3 text-right font-semibold text-charcoal-700">
                  -{entry.baselineImprovementPct}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
