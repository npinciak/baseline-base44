/** Shared card shell so every Profile block reads as one system. */
export default function ProfileSection({ id, icon: Icon, title, action, children, className = '' }) {
  return (
    <section id={id} className={`relative min-w-0 scroll-mt-6 overflow-hidden bg-gradient-to-br from-[#2EFD7A]/[0.05] via-white/[0.02] to-[#2EA0FD]/[0.07] border border-white/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 ${className}`}>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2EFD7A]/60 to-[#2EA0FD]/60" />
      <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
        <h3 className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">
          {Icon && <Icon className="w-4 h-4 text-[#2EFD7A]" />}
          {title}
        </h3>
        {action}
      </div>
      {children}
    </section>
  );
}