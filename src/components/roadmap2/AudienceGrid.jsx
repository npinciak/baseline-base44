import { AUDIENCES } from '@/lib/roadmap2';
import SectionTitle from './SectionTitle';

export default function AudienceGrid() {
  return (
    <section>
      <SectionTitle eyebrow="Who it's for" title="Three segments, one path" sub="Eligibility, guardian involvement and privacy are open questions to settle with partners and legal advisors." />
      <div className="grid md:grid-cols-3 gap-4">
        {AUDIENCES.map((a) => (
          <div key={a.key} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <div className="w-2.5 h-2.5 rounded-full mb-4" style={{ background: a.accent, boxShadow: `0 0 14px ${a.accent}` }} />
            <h3 className="text-white font-display font-bold text-lg">{a.label}</h3>
            <p className="text-sm mt-1" style={{ color: a.accent }}>{a.focus}</p>
            <ul className="mt-4 space-y-2">
              {a.considerations.map((c) => (
                <li key={c} className="text-white/55 text-xs leading-relaxed flex gap-2">
                  <span className="text-white/25">—</span>{c}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}