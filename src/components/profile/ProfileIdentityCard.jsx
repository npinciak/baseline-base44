import { useState } from 'react';
import { Check, Pencil, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';
import { getDisplayName } from '@/lib/displayName';
import UserAvatar from '@/components/profile/UserAvatar';
import AvatarPicker from '@/components/profile/AvatarPicker';

export default function ProfileIdentityCard({ user, profile, levelInfo, onUpdated, children }) {
  const [editing, setEditing] = useState(false);
  const [picking, setPicking] = useState(false);
  const [draft, setDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const displayName = getDisplayName(user, profile) || 'Baseline Member';
  const level = levelInfo?.current?.level || 1;
  const levelTitle = levelInfo?.current?.title || 'Trailhead';

  const startEdit = () => {
    setDraft(getDisplayName(user, profile));
    setEditing(true);
  };

  const handleSave = async (e) => {
    e?.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setSaving(true);
    try {
      const [updatedUser, syncRes] = await Promise.all([
        base44.auth.updateMe({ display_name: trimmed }),
        base44.functions.invoke('syncUserProfile', { action: 'update', display_name: trimmed }).catch(() => null),
      ]);
      const nextProfile = syncRes?.data?.profile ?? profile;
      onUpdated?.(updatedUser || { ...user, display_name: trimmed }, nextProfile);
      window.dispatchEvent(new CustomEvent('profile-updated', {
        detail: { displayName: trimmed, profile: nextProfile },
      }));
      setEditing(false);
      toast({ title: 'Display name saved', description: `Showing "${trimmed}" across your profile and dashboard.` });
    } catch {
      toast({ title: 'Could not save display name', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl sm:rounded-3xl p-px bg-gradient-to-br from-[#2EFD7A]/60 via-white/10 to-[#2EA0FD]/60">
    <div className="bg-gradient-to-br from-[#0b2a1c] via-black/95 to-[#0a1f33] backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6">
      <div className="flex items-center gap-3.5 sm:gap-5">
        <button type="button" onClick={() => setPicking(true)} aria-label="Change avatar"
          className="group relative shrink-0 rounded-2xl p-[2px] bg-gradient-to-br from-[#2EFD7A] to-[#2EA0FD] shadow-[0_0_28px_-6px_rgba(46,160,253,0.6)] transition-transform hover:scale-105">
          <UserAvatar user={user} profile={profile} className="w-14 h-14 sm:w-20 sm:h-20 rounded-[14px] text-2xl sm:text-3xl" />
          <span className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-black border border-white/20 flex items-center justify-center text-white/80 group-hover:text-white">
            <Pencil className="w-3 h-3" />
          </span>
        </button>
        <AvatarPicker open={picking} onOpenChange={setPicking} user={user} onSaved={(u) => onUpdated?.(u, profile)} />
        <div className="flex-1 min-w-0">
          {editing ? (
            <form onSubmit={handleSave} className="flex items-center gap-2 mb-1 flex-wrap">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Display name"
                autoFocus
                maxLength={60}
                disabled={saving}
                aria-label="Profile display name"
                className="bg-black/50 border border-white/20 rounded-xl px-3.5 py-1.5 text-white text-base font-semibold outline-none focus:border-[#2EFD7A] flex-1 min-w-[160px]"
              />
              <button
                type="submit"
                disabled={saving || !draft.trim()}
                aria-label="Save display name"
                className="h-9 px-3 rounded-xl bg-[#2EFD7A] text-black text-xs font-semibold flex items-center gap-1.5 hover:bg-[#2EFD7A]/90 disabled:opacity-40 transition-colors"
              >
                <Check className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                disabled={saving}
                aria-label="Cancel editing name"
                className="w-9 h-9 rounded-xl bg-white/10 text-white/70 flex items-center justify-center hover:bg-white/15 hover:text-white disabled:opacity-40 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white truncate">{displayName}</h2>
              <button
                type="button"
                onClick={startEdit}
                aria-label="Edit display name"
                className="inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto sm:px-2.5 sm:py-1 rounded-full bg-white/[0.06] border border-white/10 text-white/60 text-xs font-medium hover:bg-white/10 hover:text-white transition-colors shrink-0"
              >
                <Pencil className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                <span className="hidden sm:inline">Edit</span>
              </button>
            </div>
          )}
          <p className="text-white/50 text-sm truncate">{user?.email}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs px-2.5 py-1 rounded-full bg-gradient-to-r from-[#2EFD7A] to-[#2EA0FD] text-black font-semibold">
              Level {level} · {levelTitle}
            </span>
          </div>
        </div>
      </div>

      {children}
    </div>
    </div>
  );
}