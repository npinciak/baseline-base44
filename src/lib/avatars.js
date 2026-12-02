import { Rocket, Mountain, Leaf, Zap, Star, Compass, Sprout, PiggyBank, Gem, Sun, Waves, Target } from 'lucide-react';

// Built-in avatars. Saved on the user as `avatar_key`; no key means the initial is shown.
export const AVATARS = [
  { key: 'rocket', label: 'Rocket', icon: Rocket, bg: 'bg-gradient-to-br from-[#2EFD7A] to-[#2EA0FD]' },
  { key: 'mountain', label: 'Summit', icon: Mountain, bg: 'bg-gradient-to-br from-[#2EA0FD] to-[#2EFD7A]' },
  { key: 'sprout', label: 'Sprout', icon: Sprout, bg: 'bg-gradient-to-br from-[#2EFD7A] to-[#14b8a6]' },
  { key: 'piggy', label: 'Piggy bank', icon: PiggyBank, bg: 'bg-gradient-to-br from-[#14b8a6] to-[#2EA0FD]' },
  { key: 'zap', label: 'Spark', icon: Zap, bg: 'bg-gradient-to-tr from-[#2EA0FD] via-[#14b8a6] to-[#2EFD7A]' },
  { key: 'compass', label: 'Compass', icon: Compass, bg: 'bg-gradient-to-br from-[#0ea5e9] to-[#2EFD7A]' },
  { key: 'star', label: 'Star', icon: Star, bg: 'bg-gradient-to-bl from-[#2EFD7A] to-[#0ea5e9]' },
  { key: 'gem', label: 'Gem', icon: Gem, bg: 'bg-gradient-to-br from-[#2EA0FD] to-[#14b8a6]' },
  { key: 'leaf', label: 'Leaf', icon: Leaf, bg: 'bg-gradient-to-tr from-[#14b8a6] to-[#2EFD7A]' },
  { key: 'sun', label: 'Sunrise', icon: Sun, bg: 'bg-gradient-to-br from-[#2EFD7A] via-[#2EA0FD] to-[#14b8a6]' },
  { key: 'waves', label: 'Waves', icon: Waves, bg: 'bg-gradient-to-b from-[#2EA0FD] to-[#2EFD7A]' },
  { key: 'target', label: 'Target', icon: Target, bg: 'bg-gradient-to-br from-[#2EFD7A] to-[#2EA0FD]' },
];

export const findAvatar = (key) => AVATARS.find((a) => a.key === key) || null;