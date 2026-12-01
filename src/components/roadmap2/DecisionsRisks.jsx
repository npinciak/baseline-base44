import { AlertTriangle, FlaskConical } from 'lucide-react';
import { DECISIONS, RISKS, FIRST_TESTS } from '@/lib/roadmap2';
import SectionTitle from './SectionTitle';
import StatusPill from './StatusPill';

export default function DecisionsRisks() {
  return (
    <section>
      <SectionTitle eyebrow="Ground truth" title="Decisions, risks and first tests" />
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <p className="text-xs uppercase tracking-widest text-white/40 font-semibold mb-4">Decided vs assumed vs open</p>
          <ul className="space-y-3">
            {DECISIONS.map((d) => (
              <li key={d.text} className="flex items-start justify-between gap-3">
                <span className="text-white/75 text-sm">{d.text}</span>
                <StatusPill status={d.status} />
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-widest text-white/40 font-semibold mb-4 flex items-center gap-1.5"><FlaskConical className="w-3.5 h-3.5" />Test first</p>
            <ol className="space-y-2">
              {FIRST_TESTS.map((t, i) => (
                <li key={t} className="text-white/75 text-sm flex gap-3"><span className="text-[#2EFD7A] font-semibold">{i + 1}</span>{t}</li>
              ))}
            </ol>
          </div>
          <div className="rounded-3xl border border-red-400/15 bg-red-400/[0.03] p-6">
            <p className="text-xs uppercase tracking-widest text-red-300/70 font-semibold mb-4 flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5" />Key risks</p>
            <ul className="space-y-2.5">
              {RISKS.map((r) => (
                <li key={r.title} className="text-sm"><span className="text-white font-semibold">{r.title}: </span><span className="text-white/55">{r.text}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}