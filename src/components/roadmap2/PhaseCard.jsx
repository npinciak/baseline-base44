import { motion } from 'framer-motion';
import { Flag, Gauge } from 'lucide-react';

export default function PhaseCard({ phase }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 200, damping: 24 }}
      className="relative pl-10"
    >
      <div className="absolute left-0 top-1 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-black" style={{ background: phase.accent }}>
        {phase.id}
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl font-display font-bold text-white">{phase.name}</h3>
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: phase.accent }}>{phase.window}</span>
        </div>
        <p className="text-white/65 text-sm mt-2 leading-relaxed">{phase.outcome}</p>
        <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2">
          {phase.capabilities.map((c) => (
            <li key={c} className="text-white/80 text-sm flex gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: phase.accent }} />{c}
            </li>
          ))}
        </ul>
        <div className="mt-5 grid sm:grid-cols-2 gap-3">
          <div className="rounded-2xl bg-black/40 border border-white/5 p-3.5">
            <p className="text-[10px] uppercase tracking-widest text-white/40 font-semibold flex items-center gap-1.5"><Flag className="w-3 h-3" />Decision gate</p>
            <p className="text-white/70 text-xs mt-1.5 leading-relaxed">{phase.gate}</p>
          </div>
          <div className="rounded-2xl bg-black/40 border border-white/5 p-3.5">
            <p className="text-[10px] uppercase tracking-widest text-white/40 font-semibold flex items-center gap-1.5"><Gauge className="w-3 h-3" />Success measures</p>
            <p className="text-white/70 text-xs mt-1.5 leading-relaxed">{phase.metrics.join(' · ')}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}