import { Flame, Coins, BookOpen, Trophy } from 'lucide-react';

export default function ProfileStats({ streak, bestStreak, walletBalance, lessonsDone }) {
  const items = [
    { icon: Flame, label: 'Day streak', value: streak, color: 'text-[#2EFD7A]' },
    { icon: Trophy, label: 'Best streak', value: bestStreak, color: 'text-[#2EFD7A]' },
    { icon: BookOpen, label: 'Lessons done', value: lessonsDone, color: 'text-[#2EA0FD]' },
    { icon: Coins, label: 'Spendable BC', value: walletBalance, color: 'text-[#2EA0FD]' },
  ];
  return (
    <div className="grid grid-cols-4 gap-px mt-4 sm:mt-6 rounded-2xl overflow-hidden bg-gradient-to-r from-[#2EFD7A]/40 via-white/10 to-[#2EA0FD]/40 p-px">
      {items.map(({ icon: Icon, label, value, color }) => (
        <div key={label} className="bg-black/70 px-1.5 py-3 md:px-4 md:py-3.5 flex flex-col md:flex-row items-center text-center md:text-left gap-1.5 md:gap-3 min-w-0">
          <Icon className={`w-4 h-4 md:w-5 md:h-5 shrink-0 ${color}`} />
          <div className="min-w-0">
            <p className="text-xl font-display font-extrabold tabular-nums leading-tight bg-gradient-to-r from-white to-[#9fe9ff] bg-clip-text text-transparent">{(value || 0).toLocaleString()}</p>
            <p className="text-[10px] md:text-[11px] leading-tight text-white/50">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}