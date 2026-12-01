import { Link2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import DemoCard from '@/components/demo/DemoCard';
import { DEMO_BALANCE, DEMO_SPENDING } from '@/lib/demoData';

export default function DemoMoneyTools() {
  const { toast } = useToast();
  const total = DEMO_SPENDING.reduce((s, c) => s + c.amount, 0);
  return (
    <DemoCard tour="demo-tools" eyebrow="Money tools" title="Balance & spending">
      <p className="text-white/50 text-sm">Total balance</p>
      <p className="text-white text-4xl font-extrabold tabular-nums mb-6">${DEMO_BALANCE.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
      <div className="flex h-2.5 rounded-full overflow-hidden mb-4">
        {DEMO_SPENDING.map((c) => <div key={c.label} style={{ width: `${(c.amount / total) * 100}%`, background: c.color }} />)}
      </div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {DEMO_SPENDING.map((c) => (
          <div key={c.label} className="flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full" style={{ background: c.color }} />
            <span className="text-white/60 flex-1 truncate">{c.label}</span>
            <span className="text-white font-semibold tabular-nums">${c.amount}</span>
          </div>
        ))}
      </div>
      <button
        onClick={() => toast({ title: 'Bank linking is off in the demo', description: 'Create a free account to link a real bank.' })}
        className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full border border-white/15 text-white/80 text-sm font-semibold hover:bg-white/5 transition-colors"
      >
        <Link2 className="w-4 h-4" /> Connect a bank (demo)
      </button>
    </DemoCard>
  );
}