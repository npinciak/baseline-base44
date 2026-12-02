import { Settings2 } from 'lucide-react';
import { MONEY_TOOLS } from '@/lib/curriculum';
import { moveOps } from '@/lib/moneyMoveOps';

/** Admin-only explanation of how a Money Move is completed and what it opens. */
export default function MoveOpsNote({ chapter, className = '' }) {
  const ops = moveOps(chapter.move);
  if (!ops) return null;
  const tools = Object.values(MONEY_TOOLS).filter((t) => t.chapter === chapter.id && !['removed', 'planned'].includes(t.decision)).map((t) => t.label);
  if (chapter.move.unlocks) tools.unshift(chapter.move.unlocks);
  return (
    <div className={`rounded-xl border border-[#2EA0FD]/30 bg-[#2EA0FD]/[0.07] p-3 text-xs leading-relaxed ${className}`}>
      <p className="flex items-center gap-1.5 font-semibold text-[#2EA0FD] mb-1">
        <Settings2 className="w-3.5 h-3.5" /> Admin · {ops.mode}
      </p>
      <p className="text-white/70">{ops.how}</p>
      <p className="text-white/50 mt-1">Key: <code className="text-white/70">{chapter.move.key}</code>{tools.length > 0 && <> · Unlocks {tools.join(', ')}</>}</p>
    </div>
  );
}