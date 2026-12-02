import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const futureFeatures = [
  ['Planning and coaching', [
    'Guided goal templates for a car, a vacation, or a home, with tailored forecasts, lessons, and Money Moves.',
    'Habit comparisons that show what a spending change could do for a savings goal without changing real transactions.',
    'Baseline Plus with bank linking, unlimited goals, and advanced money tools. Lessons stay free.',
  ]],
  ['Banking and families', [
    'A savings-first checking account and debit card pilot through a banking partner.',
    'Savings buckets, card controls, and automatic transfers toward goals.',
    'Direct deposit, paycheck splitting, and BaseScore actions tied to account activity.',
    'Guardian-linked accounts for eligible younger users, subject to partner and legal review.',
  ]],
  ['Ideas under consideration', [
    'More ways to use BaseCoin in Baseline, such as perks and partner rewards.',
    'Shared goals for friends and families.',
    'Partner credit-building products and starter tools for investing and retirement.',
    'Crypto research only. A public token or transfers would require legal, security, and partner review. BaseCoin is not a cryptocurrency.',
  ]],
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
        <h1 className="text-2xl font-semibold text-foreground">Future Roadmap</h1>
        <p className="mt-2 text-sm text-foreground/70">These features are not available yet. Plans may change.</p>
        {futureFeatures.map(([heading, features]) => (
          <section key={heading} className="mt-7 border-t border-foreground/15 pt-5">
            <h2 className="text-base font-semibold text-foreground">{heading}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/80">
              {features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}