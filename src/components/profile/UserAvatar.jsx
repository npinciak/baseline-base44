import { findAvatar } from '@/lib/avatars';
import { getInitial } from '@/lib/displayName';

/** The user's chosen avatar, or their initial on the brand gradient. */
export default function UserAvatar({ user, profile, className = 'w-9 h-9 rounded-full', iconClass = 'w-1/2 h-1/2' }) {
  const avatar = findAvatar(user?.avatar_key);
  if (avatar) {
    const Icon = avatar.icon;
    return (
      <div className={`${className} ${avatar.bg} flex items-center justify-center text-black shrink-0`} aria-label={`${avatar.label} avatar`}>
        <Icon className={iconClass} strokeWidth={2.2} />
      </div>
    );
  }
  return (
    <div className={`${className} bg-gradient-to-br from-[#2EFD7A] to-[#2EA0FD] flex items-center justify-center text-black font-display font-extrabold shrink-0`}>
      {getInitial(user, profile)}
    </div>
  );
}