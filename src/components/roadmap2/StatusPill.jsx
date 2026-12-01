const STYLES = {
  decided: 'bg-[#2EFD7A]/15 text-[#2EFD7A] border-[#2EFD7A]/25',
  assumption: 'bg-[#FFB648]/15 text-[#FFB648] border-[#FFB648]/25',
  open: 'bg-[#2EA0FD]/15 text-[#2EA0FD] border-[#2EA0FD]/25',
};
const LABELS = { decided: 'Decided', assumption: 'Assumption', open: 'Open' };

export default function StatusPill({ status }) {
  return (
    <span className={`shrink-0 text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border ${STYLES[status]}`}>
      {LABELS[status]}
    </span>
  );
}