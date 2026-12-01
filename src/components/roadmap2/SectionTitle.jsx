export default function SectionTitle({ eyebrow, title, sub }) {
  return (
    <div className="mb-6">
      <p className="text-[11px] uppercase tracking-[0.25em] text-white/40 font-semibold">{eyebrow}</p>
      <h2 className="text-2xl md:text-3xl font-display font-bold text-white mt-1">{title}</h2>
      {sub && <p className="text-white/50 text-sm mt-2 max-w-2xl">{sub}</p>}
    </div>
  );
}