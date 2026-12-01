import { Check, Lock, Play } from 'lucide-react';
import DemoCard from '@/components/demo/DemoCard';
import { DEMO_CHAPTERS } from '@/lib/demoData';

const ALL = DEMO_CHAPTERS.flatMap((c) => c.lessons.map((l) => ({ title: l, color: c.color, chapter: c.title })));

export default function DemoPath({ lessonsDone, onComplete }) {
  const next = ALL[lessonsDone];
  return (
    <DemoCard tour="demo-path" eyebrow="BasePath" title="Your learning path">
      <div className="space-y-5">
        {DEMO_CHAPTERS.map((c, ci) => {
          const offset = DEMO_CHAPTERS.slice(0, ci).reduce((s, x) => s + x.lessons.length, 0);
          return (
            <div key={c.title}>
              <p className="text-sm font-semibold mb-2" style={{ color: c.color }}>Chapter {ci + 1} · {c.title}</p>
              <div className="flex flex-wrap gap-2">
                {c.lessons.map((l, li) => {
                  const idx = offset + li;
                  const done = idx < lessonsDone;
                  const current = idx === lessonsDone;
                  return (
                    <span key={l} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${done ? 'border-transparent text-black' : current ? 'border-white/40 text-white' : 'border-white/10 text-white/35'}`} style={done ? { background: c.color } : undefined}>
                      {done ? <Check className="w-3 h-3" /> : current ? <Play className="w-3 h-3" /> : <Lock className="w-3 h-3" />}{l}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <button onClick={onComplete} disabled={!next} className="mt-6 w-full py-3 rounded-full bg-[#2EFD7A] text-black font-semibold text-sm hover:bg-[#2EFD7A]/90 disabled:opacity-40 transition-all">
        {next ? `Complete "${next.title}"` : 'Path complete'}
      </button>
    </DemoCard>
  );
}