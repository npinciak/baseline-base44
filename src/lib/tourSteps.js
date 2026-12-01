// Spotlight tour steps. `target` matches a [data-tour] attribute; `route` switches pages first.

export const APP_TOUR_STEPS = [
  { title: 'Welcome to Baseline', body: 'Here is a quick look around. You can skip now and restart any time from Help.' },
  { route: '/dashboard', target: 'nav-home', title: 'Home: your BasePath', body: 'Your learning path lives here. Each lesson and Money Move moves you forward.' },
  { route: '/dashboard', target: 'xp-bar', title: 'Level, coins and streak', body: 'Finishing lessons earns BaseCoins and levels you up. Keep your daily streak going.' },
  { route: '/dashboard', target: 'basescore', title: 'Your BaseScore', body: 'A 0 to 500 score that grows with what you learn and the real money actions you take.' },
  { route: '/money', target: 'nav-money', title: 'Money hub', body: 'Goals, forecasts, your financial calendar and money tools all live here.' },
  { route: '/money', target: 'money-tools', title: 'Money tools', body: 'Tools unlock as you learn. Finish the matching lessons to open each one.' },
  { route: '/basecamp', target: 'nav-basecamp', title: 'Basecamp', body: 'Spend the BaseCoins you earn on power-ups and rewards.' },
  { route: '/profile', target: 'nav-profile', title: 'Your profile', body: 'See your stats, badges, level benefits and family settings.' },
  { target: 'help-button', title: 'Need a refresher?', body: 'Tap Help any time to replay this tour.' },
];

export const DEMO_TOUR_STEPS = [
  { target: 'demo-banner', title: 'This is a demo', body: 'Everything here uses sample data. Nothing is saved and no real accounts are touched.' },
  { target: 'demo-basescore', title: 'BaseScore', body: 'A 0 to 500 score built from what you learn and the money moves you make.' },
  { target: 'demo-path', title: 'BasePath lessons', body: 'Try it: complete a lesson and watch your BaseScore and coins go up.' },
  { target: 'demo-calendar', title: 'Financial calendar', body: 'See paydays and bills on one timeline, with your projected balance after each.' },
  { target: 'demo-goal', title: 'Savings goals', body: 'Drag the slider to see how saving more each month changes your finish date.' },
  { target: 'demo-tools', title: 'Money tools', body: 'Balances and spending at a glance. Bank linking is turned off in the demo.' },
  { target: 'help-button', title: 'Replay any time', body: 'Tap Help to restart this tour.' },
  { target: 'demo-signup', title: 'Ready for the real thing?', body: 'Create a free account to start your own path.' },
];