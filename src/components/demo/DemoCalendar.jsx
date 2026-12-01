import DemoCard from '@/components/demo/DemoCard';
import { DEMO_EVENTS, DEMO_START_BALANCE } from '@/lib/demoData';

export default function DemoCalendar() {
  let running = DEMO_START_BALANCE;
  const rows = DEMO_EVENTS.map((e) => ({ ...e, balance: (running += e.amount) }));
  return (
    <DemoCard tour="demo-calendar" eyebrow="Financial calendar" title="This month, projected">
      <div className="divide-y divide-white/5">
        {rows.map((e) => (
          <div key={`${e.day}-${e.name}`} className="flex items-center gap-4 py-2.5">
            <span className="w-10 h-10 rounded-xl bg-white/5 flex flex-col items-center justify-center shrink-0">
              <span className="text-[9px] uppercase text-white/40">Day</span>
              <span className="text-sm font-bold text-white leading-none">{e.day}</span>
            </span>
            <span className="flex-1 text-sm text-white/80">{e.name}</span>
            <span className={`text-sm font-semibold tabular-nums ${e.amount > 0 ? 'text-[#2EFD7A]' : 'text-white/70'}`}>
              {e.amount > 0 ? '+' : '-'}${Math.abs(e.amount)}
            </span>
            <span className="hidden sm:block w-20 text-right text-xs text-white/40 tabular-nums">${e.balance}</span>
          </div>
        ))}
      </div>
    </DemoCard>
  );
}