// Spotlight tour steps. `target` matches a [data-tour] attribute; `route` switches pages first.

export const APP_TOUR_STEPS = [
  { title: 'Welcome to Baseline', body: 'Here is a quick look around. You can skip now and restart any time from Help.' },
  { route: '/dashboard', target: 'nav-home', title: 'Home: your BasePath', body: 'Your learning path lives here. Each lesson and Money Move moves you forward.' },
  { route: '/dashboard', target: 'xp-bar', title: 'Level, coins and streak', body: 'Finishing lessons earns BaseCoins and levels you up. Keep your daily streak going.',
    mobile: { route: '/profile', target: 'profile-level', body: 'Finishing lessons earns BaseCoins and levels you up. On your phone, your level, coins and streak live here in Profile.' } },
  { route: '/dashboard', target: 'basescore', title: 'Your BaseScore', body: 'A 0 to 500 score that grows with what you learn and the real money actions you take.',
    mobile: { route: '/basescore', target: 'basescore-page' } },
  { route: '/money', target: 'nav-money', title: 'Money hub', body: 'Goals, forecasts, your financial calendar and money tools all live here.' },
  { route: '/money', target: 'money-tools', title: 'Money tools', body: 'Tools unlock as you learn. Finish the matching lessons to open each one.' },
  { route: '/basecamp', target: 'nav-basecamp', title: 'Basecamp', body: 'Spend the BaseCoins you earn on power-ups and rewards.' },
  { route: '/profile', target: 'nav-profile', title: 'Your profile', body: 'See your stats, badges, level benefits and family settings.' },
  { target: 'help-button', title: 'Need a refresher?', body: 'Tap Help any time to replay this tour.' },
];

export const DEMO_TOUR_STEPS = [
  { target: 'demo-banner', title: 'You are in the demo', body: 'This is the real Baseline app filled with sample data. Explore freely: nothing is saved and no real accounts are touched.' },
  ...APP_TOUR_STEPS.slice(1, -1),
  { target: 'demo-signup', title: 'Ready for the real thing?', body: 'Create a free account to start your own BasePath. Demo progress stays in the demo.' },
];