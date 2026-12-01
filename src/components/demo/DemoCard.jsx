export default function DemoCard({ tour, eyebrow, title, children, className = '' }) {
  return (
    <section data-tour={tour} className={`rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 ${className}`}>
      <p className="text-[11px] uppercase tracking-[0.22em] text-white/40 font-semibold">{eyebrow}</p>
      <h2 className="text-white text-xl font-bold mt-1 mb-5">{title}</h2>
      {children}
    </section>
  );
}