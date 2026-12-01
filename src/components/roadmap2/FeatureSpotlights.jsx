import { Car, Plane, Home, Coffee, CreditCard } from 'lucide-react';
import SectionTitle from './SectionTitle';

const GOALS = [
  { icon: Car, name: 'Car hunt', text: 'Budget, down payment, insurance and a target date.' },
  { icon: Plane, name: 'Vacation', text: 'Trip cost, savings pace and a countdown.' },
  { icon: Home, name: 'House hunt', text: 'Down payment, closing costs and readiness lessons.' },
];

export default function FeatureSpotlights() {
  return (
    <section>
      <SectionTitle eyebrow="Signature features" title="What makes Baseline different" />
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-3xl border border-[#2EFD7A]/20 bg-gradient-to-br from-[#2EFD7A]/[0.07] to-transparent p-6">
          <p className="text-[#2EFD7A] text-xs font-semibold uppercase tracking-widest">Goal builder</p>
          <p className="text-white/60 text-sm mt-2">Pick a real-life goal and Baseline builds the plan, forecast, lessons and Money Moves around it.</p>
          <div className="grid sm:grid-cols-3 gap-3 mt-5">
            {GOALS.map(({ icon: Icon, name, text }) => (
              <div key={name} className="rounded-2xl bg-black/40 border border-white/5 p-4">
                <Icon className="w-5 h-5 text-[#2EFD7A]" />
                <p className="text-white font-semibold text-sm mt-3">{name}</p>
                <p className="text-white/50 text-xs mt-1 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-[#FFB648]/20 bg-gradient-to-br from-[#FFB648]/[0.07] to-transparent p-6">
          <p className="text-[#FFB648] text-xs font-semibold uppercase tracking-widest">Habit preferences</p>
          <div className="flex items-center gap-2 mt-4">
            <Coffee className="w-5 h-5 text-[#FFB648]" />
            <p className="text-white font-semibold">Starbucks vs Dunkin</p>
          </div>
          <p className="text-white/55 text-sm mt-3 leading-relaxed">You choose your habits. Baseline shows what a switch could mean for your goal, as a what-if that never changes your real history and never judges.</p>
        </div>
      </div>
      <div className="mt-4 rounded-3xl border border-[#2EA0FD]/20 bg-gradient-to-br from-[#2EA0FD]/[0.07] to-transparent p-6 flex gap-4 items-start">
        <CreditCard className="w-6 h-6 text-[#2EA0FD] shrink-0" />
        <div>
          <p className="text-[#2EA0FD] text-xs font-semibold uppercase tracking-widest">Savings-first account + debit card</p>
          <p className="text-white/60 text-sm mt-2 leading-relaxed">The banking wedge, powered by a white-label partner. Savings is the main experience, the card is the convenient way to use money. Yield, card controls and eligibility are to be validated with partners.</p>
        </div>
      </div>
    </section>
  );
}