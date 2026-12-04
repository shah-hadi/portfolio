interface AnimatedStatusBadgeProps {
  label: string;
}

/**
 * 21st.dev-style animated availability pill with a live radar beacon
 * and subtle metallic sheen sweep across the status label.
 */
export function AnimatedStatusBadge({ label }: AnimatedStatusBadgeProps) {
  return (
    <div className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-white/12 bg-[var(--bg-surface)]/90 px-3.5 py-1.5 text-xs font-medium shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_8px_24px_rgba(0,0,0,0.35)] transition-colors hover:border-[var(--accent)]/40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/45 to-transparent"
      />
      <span className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
        <span className="status-ping-ring absolute inline-flex h-full w-full rounded-full bg-[var(--status-live)] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--status-live)]" />
      </span>
      <span className="shiny-status-text">{label}</span>
    </div>
  );
}
