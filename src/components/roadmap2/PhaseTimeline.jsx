import { PHASES } from '@/lib/roadmap2';
import SectionTitle from './SectionTitle';
import PhaseCard from './PhaseCard';

export default function PhaseTimeline() {
  return (
    <section>
      <SectionTitle eyebrow="The plan" title="Five phases, each earned" sub="Time windows are indicative. A phase starts only when the previous gate is passed." />
      <div className="relative space-y-6">
        <div className="absolute left-[13px] top-2 bottom-2 w-px bg-gradient-to-b from-[#A78BFA] via-[#2EA0FD] to-[#F472B6] opacity-40" />
        {PHASES.map((p) => <PhaseCard key={p.id} phase={p} />)}
      </div>
    </section>
  );
}