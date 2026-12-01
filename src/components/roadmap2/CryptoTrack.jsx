import { CRYPTO_STAGES } from '@/lib/roadmap2';
import SectionTitle from './SectionTitle';
import StatusPill from './StatusPill';

export default function CryptoTrack() {
  return (
    <section>
      <SectionTitle eyebrow="Gated track" title="BaseCoin and crypto" sub="BaseCoin today is an in-app reward, not a cryptocurrency. Any crypto coin is a separate, gated decision." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {CRYPTO_STAGES.map((s) => (
          <div key={s.stage} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] uppercase tracking-widest text-[#F472B6] font-semibold">{s.stage}</span>
              <StatusPill status={s.status} />
            </div>
            <p className="text-white font-semibold mt-3">{s.title}</p>
            <p className="text-white/50 text-xs mt-1.5 leading-relaxed">{s.text}</p>
          </div>
        ))}
      </div>
      <p className="text-white/40 text-xs mt-4">Required before any public token or transfers: legal, compliance, custody, security and economics sign-off.</p>
    </section>
  );
}