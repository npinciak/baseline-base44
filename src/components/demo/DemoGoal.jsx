import { useState } from 'react';
import { addMonths, format } from 'date-fns';
import { Slider } from '@/components/ui/slider';
import DemoCard from '@/components/demo/DemoCard';
import { DEMO_GOAL } from '@/lib/demoData';

export default function DemoGoal() {
  const [monthly, setMonthly] = useState(75);
  const left = DEMO_GOAL.target - DEMO_GOAL.saved;
  const months = Math.ceil(left / monthly);
  const pct = Math.round((DEMO_GOAL.saved / DEMO_GOAL.target) * 100);
  return (
    <DemoCard tour="demo-goal" eyebrow="Goal & forecast" title={DEMO_GOAL.name}>
      <div className="flex justify-between text-sm text-white/60 mb-2">
        <span><span className="text-white font-bold">${DEMO_GOAL.saved}</span> saved</span>
        <span>${DEMO_GOAL.target} goal</span>
      </div>
      <div className="h-2.5 rounded-full bg-white/10 overflow-hidden mb-6">
        <div className="h-full rounded-full bg-gradient-to-r from-[#2EFD7A] to-[#2EA0FD]" style={{ width: `${pct}%` }} />
      </div>
      <p className="text-sm text-white/60 mb-3">Save <span className="text-white font-semibold">${monthly}</span> a month</p>
      <Slider value={[monthly]} min={25} max={300} step={5} onValueChange={([v]) => setMonthly(v)} />
      <div className="mt-6 rounded-2xl bg-[#2EFD7A]/10 border border-[#2EFD7A]/20 p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-[#2EFD7A] font-semibold">Projected finish</p>
        <p className="text-white text-2xl font-bold mt-1">{format(addMonths(new Date(), months), 'MMMM yyyy')}</p>
        <p className="text-white/50 text-xs mt-1">{months} {months === 1 ? 'month' : 'months'} to go</p>
      </div>
    </DemoCard>
  );
}