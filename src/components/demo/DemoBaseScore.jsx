import { motion } from 'framer-motion';
import DemoCard from '@/components/demo/DemoCard';
import { DEMO_SCORE_CATEGORIES } from '@/lib/demoData';

export default function DemoBaseScore({ score, bonus }) {
  return (
    <DemoCard tour="demo-basescore" eyebrow="BaseScore" title="Where you stand">
      <div className="flex items-end gap-2 mb-6">
        <motion.span key={score} initial={{ scale: 1.15, color: '#2EFD7A' }} animate={{ scale: 1, color: '#ffffff' }} className="text-6xl font-extrabold tabular-nums">
          {score}
        </motion.span>
        <span className="text-white/40 text-lg mb-2">/ 500</span>
      </div>
      <div className="space-y-3">
        {DEMO_SCORE_CATEGORIES.map((c, i) => {
          const value = Math.min(100, c.value + (i === 0 ? bonus : 0));
          return (
            <div key={c.label}>
              <div className="flex justify-between text-xs text-white/60 mb-1"><span>{c.label}</span><span className="tabular-nums">{value}</span></div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${value}%`, background: c.color }} />
              </div>
            </div>
          );
        })}
      </div>
    </DemoCard>
  );
}