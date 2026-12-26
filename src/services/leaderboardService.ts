import { UserProfile } from '../types/user';
import { UserFootprintSummary } from '../types/carbon';

export interface LeaderboardEntry {
  rank: number;
  userName: string;
  avatarSymbol: string;
  city: string;
  verifiedReductionKg: number;
  streakDays: number;
  baselineImprovementPct: number;
  isCurrentUser: boolean;
}

export interface AchievementBadge {
  id: string;
  title: string;
  category: string;
  description: string;
  iconSymbol: string;
  isUnlocked: boolean;
  unlockedAtDate?: string;
}

export const COMMUNITY_LEADERBOARD_SEED: LeaderboardEntry[] = [
  {
    rank: 1,
    userName: 'Ananya Deshmukh',
    avatarSymbol: '🪷',
    city: 'Pune',
    verifiedReductionKg: 142.5,
    streakDays: 42,
    baselineImprovementPct: 34,
    isCurrentUser: false,
  },
  {
    rank: 2,
    userName: 'Kabir Varma',
    avatarSymbol: '🦅',
    city: 'Pune',
    verifiedReductionKg: 118.2,
    streakDays: 28,
    baselineImprovementPct: 28,
    isCurrentUser: false,
  },
  {
    rank: 3,
    userName: 'Priya Sharma',
    avatarSymbol: '🌿',
    city: 'Pune',
    verifiedReductionKg: 94.0,
    streakDays: 21,
    baselineImprovementPct: 24,
    isCurrentUser: false,
  },
  {
    rank: 4,
    userName: 'EcoSahara Explorer (You)',
    avatarSymbol: '🌿',
    city: 'Pune',
    verifiedReductionKg: 68.6,
    streakDays: 14,
    baselineImprovementPct: 20,
    isCurrentUser: true,
  },
  {
    rank: 5,
    userName: 'Rohan Kulkarni',
    avatarSymbol: '🐆',
    city: 'Pune',
    verifiedReductionKg: 52.4,
    streakDays: 12,
    baselineImprovementPct: 18,
    isCurrentUser: false,
  },
  {
    rank: 6,
    userName: 'Sunita Joshi',
    avatarSymbol: '🌳',
    city: 'Pune',
    verifiedReductionKg: 44.1,
    streakDays: 9,
    baselineImprovementPct: 15,
    isCurrentUser: false,
  },
];

export function getLeaderboardEntries(
  user: UserProfile,
  summary: UserFootprintSummary,
  period: 'this_week' | 'all_time' = 'this_week'
): { thisWeekRank: number; allTimeRank: number; entries: LeaderboardEntry[] } {
  const userTotalSaved = summary.totalSavedCumulativeKg;
  const userStreak = user.consistencyStreakDays;

  const entries: LeaderboardEntry[] = COMMUNITY_LEADERBOARD_SEED.map(e => {
    if (e.isCurrentUser) {
      return {
        ...e,
        userName: `${user.name} (You)`,
        avatarSymbol: user.avatarSymbol || '🌿',
        verifiedReductionKg: Number((userTotalSaved + 4.8).toFixed(1)),
        streakDays: userStreak,
      };
    }
    return period === 'this_week'
      ? { ...e, verifiedReductionKg: Number((e.verifiedReductionKg * 0.25).toFixed(1)) }
      : e;
  }).sort((a, b) => b.verifiedReductionKg - a.verifiedReductionKg);

  entries.forEach((e, idx) => {
    e.rank = idx + 1;
  });

  const currentUserEntry = entries.find(e => e.isCurrentUser);
  const userRank = currentUserEntry ? currentUserEntry.rank : 4;

  return {
    thisWeekRank: period === 'this_week' ? userRank : 4,
    allTimeRank: period === 'all_time' ? userRank : 5,
    entries,
  };
}

export function getAchievementBadges(user: UserProfile, summary: UserFootprintSummary): AchievementBadge[] {
  const savedKg = summary.totalSavedCumulativeKg;
  const streak = user.consistencyStreakDays;

  return [
    {
      id: 'bdg_streak_14',
      title: '14-Day Rhythm Guardian',
      category: 'Consistency',
      description: 'Maintain an active environmental rhythm streak for 14 consecutive days.',
      iconSymbol: '🔥',
      isUnlocked: streak >= 14,
      unlockedAtDate: '2026-08-21',
    },
    {
      id: 'bdg_transit_pioneer',
      title: 'Metro Transit Pioneer',
      category: 'Transportation',
      description: 'Verify 5 low-carbon public transit commutes on Pune Metro.',
      iconSymbol: '🚆',
      isUnlocked: true,
      unlockedAtDate: '2026-08-20',
    },
    {
      id: 'bdg_thermostat_master',
      title: 'HVAC Thermal Master',
      category: 'Energy',
      description: 'Set air conditioner thermostat to 24°C or higher for 7 days.',
      iconSymbol: '❄️',
      isUnlocked: true,
      unlockedAtDate: '2026-08-19',
    },
    {
      id: 'bdg_solar_advocate',
      title: 'Deccan Solar Advocate',
      category: 'Renewable',
      description: 'Offset household energy consumption using solar micro-grid pooling.',
      iconSymbol: '☀️',
      isUnlocked: savedKg >= 50,
      unlockedAtDate: '2026-08-18',
    },
    {
      id: 'bdg_zero_waste',
      title: 'Zero Landfill Champion',
      category: 'Waste',
      description: 'Compost 10 kg of organic kitchen waste at home.',
      iconSymbol: '🌱',
      isUnlocked: false,
    },
    {
      id: 'bdg_eco_pioneer',
      title: 'Ecosystem Sanctuary Pioneer',
      category: 'Garden',
      description: 'Reach Sanctuary Level 5 in My Garden.',
      iconSymbol: '👑',
      isUnlocked: false,
    },
  ];
}
