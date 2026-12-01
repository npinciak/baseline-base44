import { Compass, X } from 'lucide-react';

/** Floating demo notice: sample-data label, tour starter, sign-up and exit. Plain links leave the demo entirely. */
export default function DemoBar({ onTour }) {
  return (
    <div
      data-tour="demo-banner"
      className="fixed z-50 left-4 right-4 bottom-24 md:bottom-6 md:left-auto md:right-6 md:max-w-[calc(100%-18rem)] flex flex-wrap items-center gap-2 sm:gap-3 rounded-2xl border border-white/15 bg-black/80 backdrop-blur-xl px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
    >
      <span className="flex items-center gap-2 text-xs text-white/75 mr-auto">
        <span className="w-2 h-2 rounded-full bg-[#2EFD7A] animate-pulse" />
        Demo with sample data. Nothing is saved.
      </span>
      <button
        onClick={onTour}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-white/85 text-xs font-semibold hover:border-white/35 hover:text-white transition-colors"
      >
        <Compass className="w-3.5 h-3.5 text-[#2EA0FD]" /> Take the tour
      </button>
      <a
        href="/register"
        data-tour="demo-signup"
        className="px-3.5 py-1.5 rounded-full bg-[#2EFD7A] text-black text-xs font-bold hover:bg-[#2EFD7A]/90 transition-colors"
      >
        Create free account
      </a>
      <a href="/" aria-label="Exit demo" className="p-1.5 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors">
        <X className="w-4 h-4" />
      </a>
    </div>
  );
}