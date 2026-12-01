// Baseline 2.0 roadmap content. Static planning document, not live data.
// Status: "decided" = confirmed Baseline decision, "assumption" = working hypothesis, "open" = unresolved.

export const EXEC_SUMMARY = {
  headline: 'From money lessons to a money home.',
  body: 'Baseline 2.0 turns the learning path, BaseScore and forecasting into a full personal finance platform for high-school students, college students and young adults. The banking wedge is a savings-first account with a debit card from a white-label partner. What makes it different is everything around the account: lessons, a goal builder and habit-aware coaching that make saving feel personal.',
  pillars: ['Learn', 'Plan goals', 'Shape habits', 'Save with a real account'],
};

export const TODAY = [
  { name: 'BasePath learning', note: 'Chapters, loops, checkpoints and Money Moves' },
  { name: 'BaseScore', note: '0 to 500 score driven by lessons and real actions' },
  { name: 'Financial calendar', note: 'Sandbox projections of income and expenses' },
  { name: 'Savings goals', note: 'Goals, plans, forecasts and trophies' },
  { name: 'BaseCoin', note: 'Closed-loop, non-cash in-app rewards' },
  { name: 'Money tools', note: 'Balances, transactions and coach, unlocked by learning' },
];

export const AUDIENCES = [
  {
    key: 'hs', label: 'High school', accent: '#FFB648',
    focus: 'First paycheck, first card, first goal',
    considerations: ['Many users may be minors: guardian involvement and consent flows to validate', 'Account and card eligibility depends on the partner program', 'Stricter privacy and data defaults', 'School and family distribution channels'],
  },
  {
    key: 'college', label: 'College', accent: '#2EA0FD',
    focus: 'Living on a budget, building credit, avoiding debt traps',
    considerations: ['Irregular income such as part-time jobs, aid and refunds', 'Campus clubs and ambassadors as acquisition', 'Credit-building lessons tied to real behavior', 'Moving from family support to independence'],
  },
  {
    key: 'young_adult', label: 'Young adults', accent: '#2EFD7A',
    focus: 'Steady income, big goals, first major purchases',
    considerations: ['Payroll, taxes and workplace benefits', 'Car, vacation and house goals become real', 'Highest likely fit for direct deposit to the account', 'Most mature eligibility path for banking'],
  },
];

export const PHASES = [
  {
    id: 0, name: 'Discover & validate', window: 'Next 6 months', accent: '#A78BFA',
    outcome: 'Know who we serve first, which partner can power the account, and what users will actually pay for.',
    capabilities: ['Interviews with HS, college and young adult users plus parents', 'Shortlist and diligence white-label banking partners', 'Clickable prototypes of goal builder and habit coach', 'Legal review of minor accounts, rewards and crypto boundaries', 'Finalize Free vs Plus limits'],
    gate: 'Advance when a launch segment is chosen, at least one partner passes diligence, and prototypes test well.',
    metrics: ['Interview count per segment', 'Prototype task success', 'Partner term sheet in hand'],
  },
  {
    id: 1, name: 'Goal builder & habit coach', window: 'Year 1', accent: '#2EFD7A',
    outcome: 'Users define real goals and see how their own habits move them closer, all inside today\u2019s app.',
    capabilities: ['Guided goal templates: car hunt, vacation, house hunt', 'Each goal links to a plan, forecast, lessons and Money Moves', 'Habit preferences such as Starbucks vs Dunkin turned into what-if scenarios', 'Plus subscription launch with bank linking and unlimited goals'],
    gate: 'Advance when goal creation and weekly return rates hit targets and Plus conversion proves demand.',
    metrics: ['Goals created per active user', 'Weekly retention', 'Free to Plus conversion'],
  },
  {
    id: 2, name: 'Savings account + debit card pilot', window: 'Year 2', accent: '#2EA0FD',
    outcome: 'A limited group opens a savings-first account with an attached debit card, managed inside Baseline.',
    capabilities: ['Partner onboarding and identity checks in-app', 'Goal buckets inside the account', 'Card controls that protect savings goals', 'Auto-transfers from habit wins into goals', 'Support model shared with partner'],
    gate: 'Advance when pilot funding, card activity, support load and unit economics meet plan.',
    metrics: ['Funded accounts', 'Average balance', 'Card activation', 'Support tickets per account'],
  },
  {
    id: 3, name: 'Scale banking & families', window: 'Year 3', accent: '#FFB648',
    outcome: 'The account opens to all supported segments, with guardian tools where needed.',
    capabilities: ['Wider launch geography as partner allows', 'Guardian-linked accounts for eligible younger users', 'Direct deposit and paycheck splitting into goals', 'BaseScore actions powered by real account behavior'],
    gate: 'Advance when the platform is profitable per account and compliance reviews are clean.',
    metrics: ['Direct deposit adoption', 'Goals funded through the account', 'Revenue per account'],
  },
  {
    id: 4, name: 'Conditional expansion', window: 'Years 4 to 5', accent: '#F472B6',
    outcome: 'Baseline grows into a broader platform only where earlier phases earned the right.',
    capabilities: ['Crypto coin, only if every crypto gate passes', 'Credit-building products with a partner', 'Investing and retirement starters', 'Peer goals and family sharing'],
    gate: 'Each expansion is decided on its own, with its own legal, economic and safety review.',
    metrics: ['Per-feature business case', 'Regulatory clearance', 'User demand signals'],
  },
];

export const CRYPTO_STAGES = [
  { stage: 'Today', title: 'BaseCoin rewards', text: 'Closed-loop, non-transferable, non-cash in-app rewards. Not a cryptocurrency.', status: 'decided' },
  { stage: 'Stage 1', title: 'Richer closed-loop uses', text: 'Power-ups, perks and partner rewards that stay inside Baseline.', status: 'assumption' },
  { stage: 'Stage 2', title: 'Crypto research', text: 'Legal, custody, compliance, security and economics review. Public token deferred until at least 2027.', status: 'decided' },
  { stage: 'Stage 3', title: 'Go or no-go', text: 'Any public token or transfer feature launches only if every gate passes. Otherwise BaseCoin stays closed-loop.', status: 'open' },
];

export const FIRST_TESTS = [
  'Interview 10+ users in each segment about goals and saving habits',
  'Prototype the car hunt goal end to end and test it',
  'Test the Starbucks vs Dunkin scenario: does it motivate or feel judgmental?',
  'Request proposals from 3 to 5 white-label banking partners',
  'Get a legal read on minors, rewards and crypto before building',
];

export const DECISIONS = [
  { text: 'Savings-first account with debit card is the banking wedge', status: 'decided' },
  { text: 'Work with a white-label partner rather than become a bank', status: 'decided' },
  { text: 'Lessons stay free; bank linking and advanced tools are Plus', status: 'decided' },
  { text: 'BaseCoin stays closed-loop; no public token before 2027', status: 'decided' },
  { text: 'Which segment launches the account first', status: 'open' },
  { text: 'Which partner, terms, yield and card controls', status: 'open' },
  { text: 'How guardian involvement works for younger users', status: 'open' },
  { text: 'Habit coaching increases saving without feeling preachy', status: 'assumption' },
  { text: 'Young adults are the most likely early depositors', status: 'assumption' },
];

export const RISKS = [
  { title: 'Partner dependency', text: 'Capabilities, eligibility and timelines depend on the chosen partner.' },
  { title: 'Younger users', text: 'Minor accounts, consent and privacy need legal guidance before launch.' },
  { title: 'Crypto regulation', text: 'Rules can change; treat any token as optional, never assumed.' },
  { title: 'Unit economics', text: 'Low starting balances can make accounts costly to serve.' },
  { title: 'Trust', text: 'A money app for young people must be clear, safe and never pushy.' },
];