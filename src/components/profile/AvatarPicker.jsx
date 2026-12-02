import { useState } from 'react';
import { Check } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { AVATARS } from '@/lib/avatars';

/** Grid of built-in avatars. Saves the pick on the user and tells the rest of the app. */
export default function AvatarPicker({ open, onOpenChange, user, onSaved }) {
  const [saving, setSaving] = useState(null);
  const { toast } = useToast();

  const choose = async (key) => {
    setSaving(key);
    try {
      const updated = await base44.auth.updateMe({ avatar_key: key });
      onSaved?.(updated || { ...user, avatar_key: key });
      window.dispatchEvent(new CustomEvent('profile-updated', { detail: { avatarKey: key } }));
      onOpenChange(false);
    } catch {
      toast({ title: 'Could not save your avatar', variant: 'destructive' });
    } finally {
      setSaving(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-black border border-white/10 rounded-3xl max-w-md">
        <DialogHeader>
          <DialogTitle className="text-white font-display">Choose your avatar</DialogTitle>
          <DialogDescription className="text-white/50">Pick the one that feels like you. You can change it anytime.</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-4 gap-3 pt-2">
          {AVATARS.map(({ key, label, icon: Icon, bg }) => {
            const active = user?.avatar_key === key;
            return (
              <button key={key} type="button" onClick={() => choose(key)} disabled={!!saving} aria-label={label}
                className={`relative aspect-square rounded-2xl ${bg} flex items-center justify-center text-black transition-all duration-200 hover:scale-105 disabled:opacity-60 ${active ? 'ring-2 ring-white ring-offset-2 ring-offset-black' : ''}`}>
                <Icon className="w-1/2 h-1/2" strokeWidth={2.2} />
                {(active || saving === key) && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}