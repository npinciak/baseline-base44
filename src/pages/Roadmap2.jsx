import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { base44 } from '@/api/base44Client';

// Ordered by user value relative to effort. Levels are rough, not estimates.
// Status: Decided = confirmed direction, Planned = intended but still being shaped, Idea = tentative.
const ITEMS = [
  { title: 'Guided goal templates', detail: 'Car, vacation and home goals that set up a plan, forecast, lessons and Money Moves in one step.', value: 'High', effort: 'Low', status: 'Planned' },
  { title: 'Habit what-if scenarios', detail: 'Show how a spending change, like Starbucks vs Dunkin, speeds up a goal without touching real transactions. Needs testing so it motivates rather than judges.', value: 'High', effort: 'Medium', status: 'Planned' },
  { title: 'Baseline Plus subscription', detail: 'Bank linking, unlimited goals and advanced money tools for subscribers. Lessons stay free.', value: 'High', effort: 'Medium', status: 'Decided' },
  { title: 'More ways to use BaseCoin', detail: 'Perks, power-ups and partner rewards that stay inside Baseline.', value: 'Medium', effort: 'Low', status: 'Idea' },
  { title: 'Shared goals', detail: 'Save toward a goal together with friends or family.', value: 'Medium', effort: 'Medium', status: 'Idea' },
  { title: 'Savings account and debit card pilot', detail: 'A savings-first account and card through a white-label banking partner, offered to a small group first. Partner and launch group not chosen yet.', value: 'Very high', effort: 'High', status: 'Decided' },
  { title: 'Goal buckets, card controls and auto-transfers', detail: 'Split savings into goals, protect them from spending and move habit wins into goals. Depends on the account pilot.', value: 'High', effort: 'High', status: 'Planned' },
  { title: 'Direct deposit and paycheck splitting', detail: 'Route part of each paycheck straight into goals, with BaseScore actions tied to real account activity.', value: 'High', effort: 'High', status: 'Planned' },
  { title: 'Guardian-linked accounts', detail: 'Accounts for eligible younger users with a parent or guardian involved. Subject to partner and legal review.', value: 'Medium', effort: 'High', status: 'Idea' },
  { title: 'Credit-building and investing starters', detail: 'Partner credit-builder products and first steps into investing and retirement.', value: 'Medium', effort: 'High', status: 'Idea' },
  { title: 'Crypto research', detail: 'Research only. No public token before 2027, and only if legal, security and partner reviews all pass. BaseCoin is not a cryptocurrency.', value: 'Low', effort: 'Very high', status: 'Idea' },
];

export default function Roadmap2() {
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    base44.auth.me()
      .then((u) => setStatus(u?.role === 'admin' ? 'admin' : 'denied'))
      .catch(() => setStatus('denied'));
  }, []);

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="w-8 h-8 border-4 border-white/10 border-t-[#2EFD7A] rounded-full animate-spin" />
      </div>
    );
  }

  if (status === 'denied') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black px-6 text-center">
        <Lock className="w-8 h-8 text-white/40 mb-4" />
        <p className="text-white text-xl font-bold">Admin access only</p>
        <p className="text-white/50 text-sm mt-2 max-w-sm">The Baseline 2.0 roadmap is reserved for app admins.</p>
        <Link to="/dashboard" className="mt-6 px-5 py-2.5 rounded-full bg-[#2EFD7A] text-black text-sm font-semibold">Back to dashboard</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black px-5 py-12 sm:px-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-semibold text-foreground">Baseline 2.0 Priorities</h1>
        <p className="mt-2 text-sm text-foreground/70">Ranked by value to users relative to effort. None of these are available yet, and plans may change.</p>
        <ol className="mt-8 list-decimal space-y-5 pl-6 text-foreground marker:text-foreground/50">
          {ITEMS.map((item) => (
            <li key={item.title} className="pl-1">
              <p className="font-semibold">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/75">{item.detail}</p>
              <p className="mt-1 text-xs text-foreground/50">Value: {item.value} · Effort: {item.effort} · {item.status}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}