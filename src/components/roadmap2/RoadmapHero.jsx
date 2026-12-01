import { motion } from 'framer-motion';
import { EXEC_SUMMARY, TODAY } from '@/lib/roadmap2';

export default function RoadmapHero() {
  return (
    <section>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[11px] uppercase tracking-[0.3em] text-[#2EFD7A] font-semibold">
        Baseline 2.0 · Five-year roadmap
      </motion.p>
      <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="text-4xl md:text-6xl font-display font-extrabold text-white mt-3 leading-[1.05]">
        {EXEC_SUMMARY.headline}
      </motion.h1>
      <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-white/60 text-base md:text-lg mt-5 max-w-3xl leading-relaxed">
        {EXEC_SUMMARY.body}
      </motion.p>
      <div className="flex flex-wrap gap-2 mt-6">
        {EXEC_SUMMARY.pillars.map((p, i) => (
          <span key={p} className="text-sm px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-white/80">
            <span className="text-white/35 mr-1.5">0{i + 1}</span>{p}
          </span>
        ))}
      </div>
      <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <p className="text-xs uppercase tracking-widest text-white/40 font-semibold mb-4">What Baseline has today</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TODAY.map((t) => (
            <div key={t.name}>
              <p className="text-white font-semibold text-sm">{t.name}</p>
              <p className="text-white/45 text-xs mt-0.5">{t.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}