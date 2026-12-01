import { Link } from 'react-router-dom';
import { FlaskConical, Coins } from 'lucide-react';
import HelpButton from '@/components/tour/HelpButton';

export default function DemoHeader({ coins, onHelp }) {
  return (
    <header className="sticky top-0 z-40 bg-black/70 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="text-white font-bold text-lg">Baseline</Link>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1 text-sm text-white/70 font-semibold tabular-nums"><Coins className="w-4 h-4 text-[#2EA0FD]" />{coins} BC</span>
          <HelpButton onClick={onHelp} />
          <Link to="/register" data-tour="demo-signup" className="px-4 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors">Sign up free</Link>
        </div>
      </div>
      <div data-tour="demo-banner" className="bg-[#FFB648]/10 border-t border-[#FFB648]/20">
        <p className="max-w-6xl mx-auto px-5 py-2 text-xs sm:text-sm text-[#FFB648] flex items-center gap-2">
          <FlaskConical className="w-4 h-4 shrink-0" /> Demo mode: sample data only. Nothing you do here is saved.
        </p>
      </div>
    </header>
  );
}