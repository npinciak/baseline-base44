// SAMPLE DATA for the public demo. Static and local only, never tied to real users.

export const DEMO_BASE_SCORE = 280;
export const DEMO_SCORE_PER_LESSON = 6;
export const DEMO_COINS_PER_LESSON = 10;

export const DEMO_SCORE_CATEGORIES = [
  { label: 'Financial knowledge', value: 64, color: '#2EFD7A' },
  { label: 'Income to debt', value: 72, color: '#2EA0FD' },
  { label: 'Preparedness', value: 51, color: '#FFB648' },
  { label: 'Credit health', value: 60, color: '#A78BFA' },
];

export const DEMO_CHAPTERS = [
  { title: 'Money basics', color: '#2EFD7A', lessons: ['What money is for', 'Needs vs wants', 'Your first budget'] },
  { title: 'Saving', color: '#2EA0FD', lessons: ['Pay yourself first', 'Emergency funds', 'High-yield savings'] },
  { title: 'Credit', color: '#FFB648', lessons: ['How credit works', 'Your credit score', 'Avoiding debt traps'] },
];

export const DEMO_START_BALANCE = 640;
export const DEMO_EVENTS = [
  { day: 1, name: 'Rent share', amount: -450 },
  { day: 5, name: 'Paycheck', amount: 820 },
  { day: 8, name: 'Phone bill', amount: -45 },
  { day: 12, name: 'Groceries', amount: -120 },
  { day: 15, name: 'Streaming', amount: -11 },
  { day: 19, name: 'Paycheck', amount: 820 },
  { day: 22, name: 'Gas', amount: -60 },
  { day: 26, name: 'Dinner out', amount: -38 },
];

export const DEMO_GOAL = { name: 'Emergency fund', target: 1000, saved: 420 };

export const DEMO_BALANCE = 1284.52;
export const DEMO_SPENDING = [
  { label: 'Bills & utilities', amount: 495, color: '#2EA0FD' },
  { label: 'Food & dining', amount: 312, color: '#FFB648' },
  { label: 'Transportation', amount: 140, color: '#2EFD7A' },
  { label: 'Entertainment', amount: 86, color: '#F472B6' },
];