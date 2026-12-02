import { base44 } from '@/api/base44Client';

/** Active savings goals plus completed-goal trophies, used for BaseScore goal milestones. */
export async function loadGoalMilestones(userId) {
  const [goalsRes, trophies] = await Promise.all([
    base44.functions.invoke('getSupabaseGoals', {}).catch(() => null),
    base44.entities.GoalTrophy.filter({ user_id: userId }).catch(() => []),
  ]);
  return { goals: goalsRes?.data?.goals || [], trophies: trophies || [] };
}