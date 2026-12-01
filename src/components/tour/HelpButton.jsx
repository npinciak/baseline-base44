import { HelpCircle } from 'lucide-react';

export default function HelpButton({ onClick, className = '' }) {
  return (
    <button
      onClick={onClick}
      data-tour="help-button"
      aria-label="Help: restart the product tour"
      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-black/70 backdrop-blur-xl text-white/80 text-sm font-semibold hover:text-white hover:border-white/30 transition-colors ${className}`}
    >
      <HelpCircle className="w-4 h-4 text-[#2EA0FD]" /> Help
    </button>
  );
}