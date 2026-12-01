import { demo, newId, lessonsReady } from '@/lib/demo/demoStore';
import { LESSON_REWARD } from '@/lib/coinEconomy';
import { STREAK_SHIELD_COST } from '@/lib/coinLevels';

const SIGN_UP = 'Create a free account to use it for real.';
export const blocked = (msg, code) => {
  const e = new Error(msg);
  e.response = { data: { error: msg, code } };
  throw e;
};
const goal = (id) => demo().goals.find((g) => g.id === id);

// Demo stand-ins for backend functions. Anything not listed is turned off.
const HANDLERS = {
  getPayloadLessons: async () => ({ modules: await lessonsReady() }),
  getUserProfile: () => ({ profile: demo().profile }),
  syncUserProfile: ({ action, display_name } = {}) => {
    if (action === 'update' && display_name) demo().user.display_name = display_name;
    return { profile: demo().profile };
  },
  getWallet: () => ({ balance: demo().wallet }),
  curriculumReview: () => ({ allowed: false }),
  getMxTransactions: () => ({ transactions: [] }),
  getMxAccounts: () => ({ accounts: [] }),
  getMxOAuthUrl: () => ({ error: `Bank linking is turned off in the demo. ${SIGN_UP}` }),
  creditWallet: ({ moduleId }) => {
    const s = demo();
    if (s.credited.has(String(moduleId))) return { awarded: 0, newBalance: s.wallet };
    s.credited.add(String(moduleId));
    s.wallet += LESSON_REWARD;
    return { awarded: LESSON_REWARD, newBalance: s.wallet };
  },
  activateStreakShield: () => {
    const s = demo();
    if (s.wallet < STREAK_SHIELD_COST) blocked('Not enough BaseCoins yet. Finish a few more lessons first.');
    s.wallet -= STREAK_SHIELD_COST;
    s.records.UserStats[0].streak_shield_active = true;
    return { newBalance: s.wallet };
  },
  redeemGiftCard: () => blocked(`Gift card redemption is turned off in the demo. ${SIGN_UP}`),
  familyAccount: ({ action }) => (action === 'get'
    ? { family: null, me: null, members: [], pending: [] }
    : blocked(`Family accounts are turned off in the demo. ${SIGN_UP}`)),
  getSupabaseGoals: () => ({ goals: demo().goals.map((g) => ({ ...g })), subscription: { paid: false } }),
  createSupabaseGoal: (p) => {
    if (demo().goals.some((g) => !g.archived)) blocked('Free accounts include one goal.', 'GOAL_LIMIT');
    const g = { id: newId(), archived: false, ...p };
    demo().goals.push(g);
    return { goal: g };
  },
  updateSupabaseGoal: ({ supabaseGoalId, ...changes }) => ({ goal: Object.assign(goal(supabaseGoalId) || {}, changes) }),
  archiveSupabaseGoal: ({ supabaseGoalId }) => { Object.assign(goal(supabaseGoalId) || {}, { archived: true }); return { success: true }; },
  deleteSupabaseGoal: ({ supabaseGoalId }) => { demo().goals = demo().goals.filter((g) => g.id !== supabaseGoalId); return { success: true }; },
  moneyCoachAsk: ({ question }) => ({
    answer: `The Money Coach is in preview mode here, so it isn't answering live. With a free account it reads your own spending and answers questions like "${question}" in plain language.`,
    follow_ups: ['Where did most of my money go?', 'How can I save $50 more a month?'],
  }),
};

export async function demoInvoke(name, payload = {}) {
  const handler = HANDLERS[name] || (() => blocked(`This action is turned off in the demo. ${SIGN_UP}`));
  return { data: await handler(payload) };
}