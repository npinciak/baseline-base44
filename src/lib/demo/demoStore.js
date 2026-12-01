// SAMPLE DATA for the public demo. Lives only in memory for the visit, never tied to real users.
import { CHAPTERS } from '@/lib/curriculum';
import { LESSON_REWARD } from '@/lib/coinEconomy';

export const DEMO_USER_ID = 'demo-user';
const day = (offset) => new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10);
const event = (name, amount, type, category, day_of_month) => ({
  user_id: DEMO_USER_ID, name, amount, type, category, day_of_month, is_recurring: true, frequency: 'monthly',
});

let state = null;
let counter = 0;
export const newId = () => `demo-${++counter}`;
export const demo = () => state;

export function resetDemoStore(fetchLessons) {
  const withIds = (rows) => rows.map((r) => ({ id: newId(), created_by_id: DEMO_USER_ID, ...r }));
  state = {
    fetchLessons,
    lessonsPromise: null,
    wallet: 260,
    credited: new Set(),
    user: { id: DEMO_USER_ID, email: 'jordan@sample.baseline', full_name: 'Jordan Rivera', display_name: 'Jordan', role: 'user', product_tour_completed: true },
    profile: { first_name: 'Jordan', last_name: 'Rivera' },
    goals: [{ id: 'demo-goal-1', name: 'Emergency Fund', goal_type: 'emergency', target_amount: 1500, current_amount: 420, target_date: day(240), currency_code: 'USD', archived: false }],
    records: {
      UserStats: withIds([{ user_id: DEMO_USER_ID, total_xp: 0, current_level: 1, current_streak: 6, longest_streak: 12, last_activity_date: day(-1), onboarding_completed: true, base_score: 280, score_financial_knowledge: 64, score_income_debt: 72, score_preparedness: 51, score_risk_appetite: 55, score_credit_health: 60 }]),
      Badge: withIds([
        { name: 'First Steps', description: 'Finished your first lesson', icon: '🚀' },
        { name: 'On Fire', description: 'Kept a 5-day streak', icon: '🔥' },
        { name: 'Saver', description: 'Created your first savings goal', icon: '🐷' },
        { name: 'Credit Pro', description: 'Finished the credit chapter', icon: '💳' },
      ]),
      UserBadge: [],
      FinancialEvent: withIds([
        event('Rent share', 450, 'expense', 'bills_utilities', 1),
        event('Paycheck', 820, 'income', 'income', 5),
        event('Phone bill', 45, 'expense', 'bills_utilities', 8),
        event('Groceries', 120, 'expense', 'food_dining', 12),
        event('Streaming', 11, 'expense', 'entertainment', 15),
        event('Paycheck', 820, 'income', 'income', 19),
        event('Gas', 60, 'expense', 'transportation', 22),
      ]),
    },
  };
  const badges = state.records.Badge;
  state.records.UserBadge = withIds(badges.slice(0, 3).map((b) => ({ user_id: DEMO_USER_ID, badge_id: b.id, earned_at: day(-3) })));
}

// The sample learner has finished the first two chapters (and their Money Moves) and one lesson of the third.
function seedProgress(modules) {
  const byId = Object.fromEntries(modules.map((m) => [String(m.id), m]));
  const doneUnits = [...CHAPTERS[0].units, ...CHAPTERS[1].units, CHAPTERS[2].units[0]].map(String).filter((u) => byId[u]);
  state.records.UserProgress = doneUnits.flatMap((u) => byId[u].lessons.map((l) => ({
    id: newId(), user_id: DEMO_USER_ID, lesson_id: l.id, module_id: u, completed: true, xp_earned: 0, completed_at: day(-2),
  })));
  state.records.MoneyMoveCompletion = CHAPTERS.slice(0, 2).map((c) => ({
    id: newId(), user_id: DEMO_USER_ID, move_key: c.move.key, chapter_id: c.id, completed_at: day(-2),
  }));
  doneUnits.forEach((u) => state.credited.add(u));
  state.records.UserStats[0].total_xp = doneUnits.length * LESSON_REWARD;
}

/** Real lesson content (read-only), loaded once; sample progress is seeded on top of it. */
export function lessonsReady() {
  state.lessonsPromise ||= state.fetchLessons()
    .then((r) => r?.data?.modules || [])
    .catch(() => [])
    .then((modules) => { seedProgress(modules); return modules; });
  return state.lessonsPromise;
}